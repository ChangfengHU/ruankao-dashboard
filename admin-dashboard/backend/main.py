"""
软考助手智能题目处理系统 - 后端服务
支持三阶段处理流程：PDF导入、智能分析、Agent协作
"""

from fastapi import FastAPI, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import asyncio
import json
import uuid
from datetime import datetime
import logging

# 导入处理模块
from services.pdf_processor import PDFProcessor
from services.llm_standardizer import LLMStandardizer
from services.question_analyzer import QuestionAnalyzer
from services.agent_manager import AgentManager
from models.schemas import (
    QuestionData,
    ProcessingStatus,
    AnalysisResult,
    AgentStatus,
    CollaborationFlow
)

# 配置日志
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="软考助手智能处理系统",
    description="AI驱动的题目导入、分析和推荐系统",
    version="1.0.0"
)

# CORS中间件
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001"],  # Next.js开发服务器
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 初始化服务
pdf_processor = PDFProcessor()
llm_standardizer = LLMStandardizer()
question_analyzer = QuestionAnalyzer()
agent_manager = AgentManager()

# 全局状态存储
processing_tasks = {}
analysis_results = {}

class PDFUploadResponse(BaseModel):
    task_id: str
    filename: str
    status: str
    message: str

class ProcessingStatusResponse(BaseModel):
    task_id: str
    status: str
    progress: float
    extracted_questions: int
    standardized_questions: int
    processing_time: str
    error_message: Optional[str] = None

@app.get("/")
async def root():
    return {"message": "软考助手智能处理系统 API"}

# ==================== 第一阶段：PDF智能导入 ====================

@app.post("/api/pdf/upload", response_model=PDFUploadResponse)
async def upload_pdf(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...)
):
    """上传PDF文件并启动智能处理流程"""
    
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="只支持PDF文件")
    
    # 生成任务ID
    task_id = str(uuid.uuid4())
    
    # 保存文件
    file_path = f"uploads/{task_id}_{file.filename}"
    content = await file.read()
    
    with open(file_path, "wb") as f:
        f.write(content)
    
    # 初始化任务状态
    processing_tasks[task_id] = {
        "status": "uploaded",
        "filename": file.filename,
        "file_path": file_path,
        "progress": 0.0,
        "extracted_questions": 0,
        "standardized_questions": 0,
        "start_time": datetime.now(),
        "error_message": None
    }
    
    # 启动后台处理任务
    background_tasks.add_task(process_pdf_pipeline, task_id, file_path)
    
    logger.info(f"PDF上传成功，任务ID: {task_id}, 文件: {file.filename}")
    
    return PDFUploadResponse(
        task_id=task_id,
        filename=file.filename,
        status="uploaded",
        message="文件上传成功，开始处理"
    )

async def process_pdf_pipeline(task_id: str, file_path: str):
    """PDF处理管道：OCR识别 -> LLM标准化 -> 数据存储"""
    
    try:
        # 更新状态：开始OCR识别
        processing_tasks[task_id].update({
            "status": "ocr_processing",
            "progress": 10.0
        })
        
        # OCR识别
        logger.info(f"开始OCR识别: {task_id}")
        ocr_results = await pdf_processor.extract_questions(file_path)
        
        processing_tasks[task_id].update({
            "progress": 40.0,
            "extracted_questions": len(ocr_results)
        })
        
        # LLM标准化
        logger.info(f"开始LLM标准化: {task_id}")
        processing_tasks[task_id].update({
            "status": "llm_standardizing",
            "progress": 50.0
        })
        
        standardized_questions = []
        for i, raw_question in enumerate(ocr_results):
            try:
                standardized = await llm_standardizer.standardize_question(raw_question)
                standardized_questions.append(standardized)
                
                # 更新进度
                progress = 50.0 + (i / len(ocr_results)) * 40.0
                processing_tasks[task_id]["progress"] = progress
                processing_tasks[task_id]["standardized_questions"] = len(standardized_questions)
                
            except Exception as e:
                logger.error(f"标准化题目失败: {e}")
                continue
        
        # 存储到数据库
        processing_tasks[task_id].update({
            "status": "storing",
            "progress": 95.0
        })
        
        # TODO: 存储到数据库
        
        # 完成处理
        end_time = datetime.now()
        processing_time = str(end_time - processing_tasks[task_id]["start_time"])
        
        processing_tasks[task_id].update({
            "status": "completed",
            "progress": 100.0,
            "processing_time": processing_time
        })
        
        logger.info(f"PDF处理完成: {task_id}, 提取{len(ocr_results)}题，标准化{len(standardized_questions)}题")
        
    except Exception as e:
        logger.error(f"PDF处理失败: {task_id}, 错误: {e}")
        processing_tasks[task_id].update({
            "status": "failed",
            "error_message": str(e)
        })

@app.get("/api/pdf/status/{task_id}", response_model=ProcessingStatusResponse)
async def get_processing_status(task_id: str):
    """获取PDF处理状态"""
    
    if task_id not in processing_tasks:
        raise HTTPException(status_code=404, detail="任务不存在")
    
    task = processing_tasks[task_id]
    processing_time = ""
    
    if task.get("processing_time"):
        processing_time = task["processing_time"]
    else:
        elapsed = datetime.now() - task["start_time"]
        processing_time = str(elapsed).split('.')[0]  # 去掉微秒
    
    return ProcessingStatusResponse(
        task_id=task_id,
        status=task["status"],
        progress=task["progress"],
        extracted_questions=task["extracted_questions"],
        standardized_questions=task["standardized_questions"],
        processing_time=processing_time,
        error_message=task.get("error_message")
    )

@app.get("/api/pdf/tasks")
async def list_processing_tasks():
    """获取所有处理任务列表"""
    return {
        "tasks": [
            {
                "task_id": task_id,
                "filename": task["filename"],
                "status": task["status"],
                "progress": task["progress"],
                "extracted_questions": task["extracted_questions"],
                "standardized_questions": task["standardized_questions"]
            }
            for task_id, task in processing_tasks.items()
        ]
    }

# ==================== 第二阶段：智能分析引擎 ====================

@app.post("/api/analysis/importance")
async def analyze_question_importance(background_tasks: BackgroundTasks):
    """启动题目重要性分析"""
    
    analysis_id = str(uuid.uuid4())
    
    # 启动分析任务
    background_tasks.add_task(run_importance_analysis, analysis_id)
    
    return {"analysis_id": analysis_id, "status": "started"}

async def run_importance_analysis(analysis_id: str):
    """执行重要性分析"""
    try:
        logger.info(f"开始重要性分析: {analysis_id}")
        
        # TODO: 从数据库获取所有题目
        questions = []  # 模拟数据
        
        # 执行分析
        results = await question_analyzer.analyze_importance(questions)
        
        analysis_results[analysis_id] = {
            "status": "completed",
            "results": results,
            "completion_time": datetime.now()
        }
        
        logger.info(f"重要性分析完成: {analysis_id}")
        
    except Exception as e:
        logger.error(f"重要性分析失败: {analysis_id}, 错误: {e}")
        analysis_results[analysis_id] = {
            "status": "failed",
            "error": str(e)
        }

@app.get("/api/analysis/importance/{analysis_id}")
async def get_importance_analysis(analysis_id: str):
    """获取重要性分析结果"""
    
    if analysis_id not in analysis_results:
        raise HTTPException(status_code=404, detail="分析任务不存在")
    
    return analysis_results[analysis_id]

@app.post("/api/analysis/year-comparison")
async def analyze_year_comparison(year1: int, year2: int):
    """年份对比分析"""
    
    try:
        results = await question_analyzer.compare_years(year1, year2)
        return {"comparison_results": results}
    except Exception as e:
        logger.error(f"年份对比分析失败: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/analysis/knowledge-distribution")
async def get_knowledge_distribution():
    """获取知识点分布统计"""
    
    try:
        distribution = await question_analyzer.analyze_knowledge_distribution()
        return {"distribution": distribution}
    except Exception as e:
        logger.error(f"知识点分布分析失败: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/analysis/trend-prediction")
async def predict_trends():
    """趋势预测分析"""
    
    try:
        predictions = await question_analyzer.predict_trends()
        return {"predictions": predictions}
    except Exception as e:
        logger.error(f"趋势预测失败: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== 第三阶段：Agent管理中心 ====================

@app.get("/api/agents/list")
async def list_agents():
    """获取所有Agent状态"""
    agents = await agent_manager.get_all_agents()
    return {"agents": agents}

@app.get("/api/agents/{agent_id}/status")
async def get_agent_status(agent_id: str):
    """获取特定Agent状态"""
    try:
        status = await agent_manager.get_agent_status(agent_id)
        return status
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Agent不存在: {agent_id}")

@app.post("/api/agents/{agent_id}/start")
async def start_agent(agent_id: str):
    """启动Agent"""
    try:
        result = await agent_manager.start_agent(agent_id)
        return {"status": "success", "message": f"Agent {agent_id} 启动成功"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/{agent_id}/stop")
async def stop_agent(agent_id: str):
    """停止Agent"""
    try:
        result = await agent_manager.stop_agent(agent_id)
        return {"status": "success", "message": f"Agent {agent_id} 停止成功"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/agents/collaboration/flows")
async def list_collaboration_flows():
    """获取协作流程列表"""
    flows = await agent_manager.get_collaboration_flows()
    return {"flows": flows}

@app.post("/api/agents/collaboration/execute")
async def execute_collaboration_flow(flow_id: str, user_id: str):
    """执行协作流程"""
    try:
        result = await agent_manager.execute_flow(flow_id, user_id)
        return {"status": "success", "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/agents/performance/metrics")
async def get_performance_metrics():
    """获取Agent性能指标"""
    metrics = await agent_manager.get_performance_metrics()
    return {"metrics": metrics}

@app.get("/api/agents/logs")
async def get_agent_logs(limit: int = 100):
    """获取Agent日志"""
    logs = await agent_manager.get_logs(limit)
    return {"logs": logs}

# ==================== 推荐API ====================

@app.post("/api/recommend/{user_id}")
async def get_user_recommendations(user_id: str, limit: int = 10):
    """为用户生成个性化推荐"""
    
    try:
        # 执行个性化推荐流程
        result = await agent_manager.execute_flow(
            "personal_recommendation_flow", 
            user_id,
            {"limit": limit}
        )
        
        return {
            "user_id": user_id,
            "recommendations": result.get("recommendations", []),
            "confidence": result.get("confidence", 0.0),
            "explanation": result.get("explanation", "")
        }
        
    except Exception as e:
        logger.error(f"推荐生成失败: {user_id}, 错误: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== 健康检查 ====================

@app.get("/health")
async def health_check():
    """健康检查接口"""
    
    # 检查各个组件状态
    pdf_health = await pdf_processor.health_check()
    llm_health = await llm_standardizer.health_check()
    analyzer_health = await question_analyzer.health_check()
    agent_health = await agent_manager.health_check()
    
    overall_health = all([pdf_health, llm_health, analyzer_health, agent_health])
    
    return {
        "status": "healthy" if overall_health else "unhealthy",
        "components": {
            "pdf_processor": pdf_health,
            "llm_standardizer": llm_health,
            "question_analyzer": analyzer_health,
            "agent_manager": agent_health
        },
        "timestamp": datetime.now()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)