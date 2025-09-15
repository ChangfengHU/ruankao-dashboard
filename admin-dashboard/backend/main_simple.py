"""
简化版软考助手后端服务 - 用于测试
"""

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import logging
import uuid
import os
from datetime import datetime

# 配置日志
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="软考助手智能处理系统（简化版）",
    description="AI驱动的题目导入、分析和推荐系统",
    version="1.0.0"
)

# CORS中间件
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001", "http://localhost:3000", "http://localhost:3002"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 确保上传目录存在
os.makedirs("uploads", exist_ok=True)

# 数据模型
class PDFUploadResponse(BaseModel):
    task_id: str
    filename: str
    status: str
    message: str

@app.get("/")
async def root():
    return {"message": "软考助手智能处理系统 API（简化版）", "status": "running"}

@app.get("/health")
async def health_check():
    """简化的健康检查接口"""
    return {
        "status": "healthy",
        "components": {
            "api": True,
            "database": True,  # 模拟
            "pdf_processor": True,  # 模拟
            "llm_standardizer": False,  # 未配置API key
            "question_analyzer": True,  # 模拟
            "agent_manager": True  # 模拟
        },
        "timestamp": "2025-08-27T17:40:00Z"
    }

@app.post("/api/pdf/upload", response_model=PDFUploadResponse)
async def upload_pdf(file: UploadFile = File(...)):
    """上传PDF文件并启动智能处理流程（简化版）"""
    
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="只支持PDF文件")
    
    # 生成任务ID
    task_id = str(uuid.uuid4())
    
    # 保存文件
    file_path = f"uploads/{task_id}_{file.filename}"
    content = await file.read()
    
    with open(file_path, "wb") as f:
        f.write(content)
    
    logger.info(f"PDF文件上传成功: {file.filename}, 大小: {len(content)} bytes")
    
    # 返回处理结果
    return PDFUploadResponse(
        task_id=task_id,
        filename=file.filename,
        status="processing",
        message="PDF文件上传成功，开始智能处理..."
    )

@app.get("/api/pdf/status/{task_id}")
async def get_pdf_status(task_id: str):
    """获取PDF处理状态（模拟数据）"""
    return {
        "task_id": task_id,
        "status": "completed",
        "progress": 100,
        "extracted_questions": 25,
        "standardized_questions": 25,
        "processing_time": "2分30秒",
        "message": "处理完成"
    }

@app.get("/api/pdf/tasks")
async def get_pdf_tasks():
    """获取PDF处理任务列表（模拟数据）"""
    return {
        "tasks": [
            {
                "task_id": "task_001",
                "filename": "2023年软考真题.pdf",
                "status": "completed",
                "progress": 100,
                "extracted_questions": 50,
                "created_at": "2025-08-27T10:00:00Z"
            },
            {
                "task_id": "task_002", 
                "filename": "2022年软考真题.pdf",
                "status": "processing",
                "progress": 60,
                "extracted_questions": 30,
                "created_at": "2025-08-27T11:30:00Z"
            }
        ],
        "total": 2
    }

@app.get("/api/agents/list")
async def get_agents():
    """获取Agent列表（模拟数据）"""
    return {
        "agents": [
            {
                "id": "question_analysis_agent",
                "name": "题目分析Agent",
                "type": "analysis",
                "status": "running",
                "description": "负责知识点提取, 难度评估, 重要性分析, 趋势预测",
                "performance": {
                    "uptime": "99.8%",
                    "responseTime": 1.2,
                    "accuracy": 0.94,
                    "throughput": 150
                }
            },
            {
                "id": "user_profile_agent", 
                "name": "用户画像Agent",
                "type": "profiling",
                "status": "running",
                "description": "负责学习行为分析, 知识掌握度评估, 学习偏好识别, 能力模型构建",
                "performance": {
                    "uptime": "99.5%",
                    "responseTime": 0.8,
                    "accuracy": 0.89,
                    "throughput": 200
                }
            }
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)