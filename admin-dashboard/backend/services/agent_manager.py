"""
Agent管理器
负责多Agent协作系统的管理、监控和调度
"""

import asyncio
import logging
from typing import Dict, List, Any, Optional
from datetime import datetime, timedelta
import uuid
import json
from enum import Enum

logger = logging.getLogger(__name__)

class AgentStatus(Enum):
    RUNNING = "running"
    IDLE = "idle"
    PAUSED = "paused"
    ERROR = "error"
    STARTING = "starting"
    STOPPING = "stopping"

class AgentType(Enum):
    ANALYSIS = "analysis"
    PROFILING = "profiling"
    RECOMMENDATION = "recommendation"
    QA = "qa"

class Agent:
    def __init__(self, agent_id: str, name: str, agent_type: AgentType, capabilities: List[str]):
        self.agent_id = agent_id
        self.name = name
        self.agent_type = agent_type
        self.capabilities = capabilities
        self.status = AgentStatus.IDLE
        self.performance = {
            "uptime": 0.0,
            "response_time": 0.0,
            "accuracy": 0.0,
            "throughput": 0
        }
        self.resources = {
            "cpu": 0,
            "memory": 0.0,
            "gpu": 0
        }
        self.last_activity = datetime.now()
        self.error_count = 0
        self.request_count = 0
        self.success_count = 0
        
    async def start(self):
        """启动Agent"""
        self.status = AgentStatus.STARTING
        # 模拟启动过程
        await asyncio.sleep(1)
        self.status = AgentStatus.RUNNING
        logger.info(f"Agent {self.name} 启动成功")
        
    async def stop(self):
        """停止Agent"""
        self.status = AgentStatus.STOPPING
        # 模拟停止过程
        await asyncio.sleep(0.5)
        self.status = AgentStatus.IDLE
        logger.info(f"Agent {self.name} 已停止")
        
    async def execute_task(self, task: Dict[str, Any]) -> Dict[str, Any]:
        """执行任务"""
        self.request_count += 1
        self.last_activity = datetime.now()
        
        try:
            # 模拟任务执行
            await asyncio.sleep(0.1)  # 模拟处理时间
            
            self.success_count += 1
            return {"status": "success", "result": f"{self.name}完成任务"}
            
        except Exception as e:
            self.error_count += 1
            logger.error(f"Agent {self.name} 任务执行失败: {e}")
            return {"status": "error", "error": str(e)}
    
    def update_performance(self):
        """更新性能指标"""
        if self.request_count > 0:
            self.performance["accuracy"] = self.success_count / self.request_count
        
        # 模拟资源使用更新
        import random
        self.resources["cpu"] = random.randint(10, 80)
        self.resources["memory"] = random.uniform(0.5, 4.0)
        if self.agent_type in [AgentType.ANALYSIS, AgentType.RECOMMENDATION]:
            self.resources["gpu"] = random.randint(50, 95)

class CollaborationFlow:
    def __init__(self, flow_id: str, name: str, description: str, steps: List[Dict[str, Any]]):
        self.flow_id = flow_id
        self.name = name
        self.description = description
        self.steps = steps
        self.performance = {
            "success_rate": 0.0,
            "average_time": 0.0,
            "daily_executions": 0
        }
        self.execution_history = []

class AgentManager:
    def __init__(self):
        self.agents = {}
        self.collaboration_flows = {}
        self.logs = []
        self.performance_metrics = {
            "overall": {
                "total_requests": 0,
                "successful_requests": 0,
                "failed_requests": 0,
                "average_response_time": 0.0,
                "peak_response_time": 0.0,
                "uptime": 99.6
            }
        }
        
        # 初始化默认Agents
        self._initialize_default_agents()
        self._initialize_collaboration_flows()
        
        # 启动监控任务 - 暂时禁用以避免阻塞
        # asyncio.create_task(self._monitoring_task())
    
    def _initialize_default_agents(self):
        """初始化默认Agents"""
        
        # 题目分析Agent
        question_agent = Agent(
            agent_id="question_analysis_agent",
            name="题目分析Agent",
            agent_type=AgentType.ANALYSIS,
            capabilities=["知识点提取", "难度评估", "重要性分析", "趋势预测"]
        )
        question_agent.performance = {
            "uptime": 99.8,
            "response_time": 1.2,
            "accuracy": 0.94,
            "throughput": 150
        }
        
        # 用户画像Agent
        profile_agent = Agent(
            agent_id="user_profile_agent",
            name="用户画像Agent",
            agent_type=AgentType.PROFILING,
            capabilities=["学习行为分析", "知识掌握度评估", "学习偏好识别", "能力模型构建"]
        )
        profile_agent.performance = {
            "uptime": 99.5,
            "response_time": 0.8,
            "accuracy": 0.89,
            "throughput": 200
        }
        
        # 推荐Agent
        recommendation_agent = Agent(
            agent_id="recommendation_agent",
            name="推荐Agent",
            agent_type=AgentType.RECOMMENDATION,
            capabilities=["协同过滤", "内容过滤", "深度推荐", "实时排序"]
        )
        recommendation_agent.performance = {
            "uptime": 99.9,
            "response_time": 2.1,
            "accuracy": 0.87,
            "throughput": 500
        }
        
        # 质量保证Agent
        qa_agent = Agent(
            agent_id="quality_assurance_agent",
            name="质量保证Agent",
            agent_type=AgentType.QA,
            capabilities=["质量监控", "异常检测", "性能优化", "报告生成"]
        )
        qa_agent.status = AgentStatus.IDLE
        qa_agent.performance = {
            "uptime": 98.2,
            "response_time": 0.5,
            "accuracy": 0.91,
            "throughput": 50
        }
        
        # 启动主要Agents
        asyncio.create_task(question_agent.start())
        asyncio.create_task(profile_agent.start())
        asyncio.create_task(recommendation_agent.start())
        
        self.agents = {
            "question_analysis_agent": question_agent,
            "user_profile_agent": profile_agent,
            "recommendation_agent": recommendation_agent,
            "quality_assurance_agent": qa_agent
        }
    
    def _initialize_collaboration_flows(self):
        """初始化协作流程"""
        
        # 个性化推荐流程
        personal_flow = CollaborationFlow(
            flow_id="personal_recommendation_flow",
            name="个性化推荐流程",
            description="用户画像Agent + 题目分析Agent + 推荐Agent协作",
            steps=[
                {"agent": "user_profile_agent", "action": "分析用户行为和能力", "status": "completed"},
                {"agent": "question_analysis_agent", "action": "筛选合适难度题目", "status": "completed"},
                {"agent": "recommendation_agent", "action": "生成个性化推荐", "status": "running"},
                {"agent": "quality_assurance_agent", "action": "质量检查和优化", "status": "pending"}
            ]
        )
        personal_flow.performance = {
            "success_rate": 0.92,
            "average_time": 3.5,
            "daily_executions": 2450
        }
        
        # 内容分析流程
        content_flow = CollaborationFlow(
            flow_id="content_analysis_flow",
            name="内容分析流程",
            description="新题目导入后的全面分析流程",
            steps=[
                {"agent": "question_analysis_agent", "action": "提取题目特征", "status": "completed"},
                {"agent": "question_analysis_agent", "action": "评估重要性和难度", "status": "completed"},
                {"agent": "quality_assurance_agent", "action": "质量验证", "status": "completed"}
            ]
        )
        content_flow.performance = {
            "success_rate": 0.96,
            "average_time": 2.1,
            "daily_executions": 150
        }
        
        self.collaboration_flows = {
            "personal_recommendation_flow": personal_flow,
            "content_analysis_flow": content_flow
        }
    
    async def health_check(self) -> bool:
        """健康检查"""
        try:
            # 检查所有Agent状态
            running_agents = sum(1 for agent in self.agents.values() if agent.status == AgentStatus.RUNNING)
            return running_agents >= len(self.agents) * 0.5  # 至少50%的Agent在运行
        except Exception as e:
            logger.error(f"Agent管理器健康检查失败: {e}")
            return False
    
    async def get_all_agents(self) -> List[Dict[str, Any]]:
        """获取所有Agent状态"""
        
        agents_info = []
        
        for agent in self.agents.values():
            agent.update_performance()  # 更新性能数据
            
            agent_info = {
                "id": agent.agent_id,
                "name": agent.name,
                "type": agent.agent_type.value,
                "status": agent.status.value,
                "description": f"负责{', '.join(agent.capabilities)}",
                "capabilities": agent.capabilities,
                "performance": {
                    "uptime": f"{agent.performance['uptime']}%",
                    "responseTime": agent.performance["response_time"],
                    "accuracy": agent.performance["accuracy"],
                    "throughput": agent.performance["throughput"]
                },
                "resources": agent.resources,
                "lastActivity": agent.last_activity.strftime("%Y-%m-%d %H:%M:%S"),
                "errorCount": agent.error_count,
                "requestCount": agent.request_count
            }
            agents_info.append(agent_info)
        
        return agents_info
    
    async def get_agent_status(self, agent_id: str) -> Dict[str, Any]:
        """获取特定Agent状态"""
        
        if agent_id not in self.agents:
            raise Exception(f"Agent不存在: {agent_id}")
        
        agent = self.agents[agent_id]
        agent.update_performance()
        
        return {
            "agent_id": agent.agent_id,
            "name": agent.name,
            "status": agent.status.value,
            "performance": agent.performance,
            "resources": agent.resources,
            "last_activity": agent.last_activity.isoformat(),
            "statistics": {
                "total_requests": agent.request_count,
                "successful_requests": agent.success_count,
                "error_count": agent.error_count,
                "success_rate": agent.performance["accuracy"]
            }
        }
    
    async def start_agent(self, agent_id: str) -> bool:
        """启动Agent"""
        
        if agent_id not in self.agents:
            raise Exception(f"Agent不存在: {agent_id}")
        
        agent = self.agents[agent_id]
        await agent.start()
        
        self._log(f"Agent启动", f"{agent.name} 已启动", "info")
        return True
    
    async def stop_agent(self, agent_id: str) -> bool:
        """停止Agent"""
        
        if agent_id not in self.agents:
            raise Exception(f"Agent不存在: {agent_id}")
        
        agent = self.agents[agent_id]
        await agent.stop()
        
        self._log(f"Agent停止", f"{agent.name} 已停止", "info")
        return True
    
    async def get_collaboration_flows(self) -> List[Dict[str, Any]]:
        """获取协作流程列表"""
        
        flows_info = []
        
        for flow in self.collaboration_flows.values():
            flow_info = {
                "id": flow.flow_id,
                "name": flow.name,
                "description": flow.description,
                "steps": flow.steps,
                "performance": flow.performance
            }
            flows_info.append(flow_info)
        
        return flows_info
    
    async def execute_flow(self, flow_id: str, user_id: str, params: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """执行协作流程"""
        
        if flow_id not in self.collaboration_flows:
            raise Exception(f"协作流程不存在: {flow_id}")
        
        flow = self.collaboration_flows[flow_id]
        execution_id = str(uuid.uuid4())
        
        logger.info(f"开始执行协作流程: {flow.name} (用户: {user_id})")
        
        try:
            results = {}
            
            # 按步骤执行流程
            for step in flow.steps:
                agent_id = step["agent"]
                action = step["action"]
                
                if agent_id not in self.agents:
                    raise Exception(f"流程中的Agent不存在: {agent_id}")
                
                agent = self.agents[agent_id]
                
                # 执行任务
                task = {
                    "flow_id": flow_id,
                    "execution_id": execution_id,
                    "user_id": user_id,
                    "action": action,
                    "params": params or {}
                }
                
                result = await agent.execute_task(task)
                results[agent_id] = result
                
                if result["status"] != "success":
                    logger.error(f"流程执行失败: {flow.name}, 步骤: {action}")
                    break
            
            # 特殊处理推荐流程
            if flow_id == "personal_recommendation_flow":
                recommendations = await self._generate_user_recommendations(user_id, params)
                results["recommendations"] = recommendations
            
            # 记录执行历史
            execution_record = {
                "execution_id": execution_id,
                "user_id": user_id,
                "timestamp": datetime.now(),
                "success": all(r.get("status") == "success" for r in results.values())
            }
            flow.execution_history.append(execution_record)
            
            self._log(f"协作流程完成", f"{flow.name} 执行成功 (用户: {user_id})", "info")
            
            return {
                "execution_id": execution_id,
                "status": "success",
                "results": results
            }
            
        except Exception as e:
            logger.error(f"协作流程执行失败: {flow.name}, 错误: {e}")
            self._log(f"协作流程失败", f"{flow.name} 执行失败: {str(e)}", "error")
            raise e
    
    async def _generate_user_recommendations(self, user_id: str, params: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """生成用户推荐（模拟）"""
        
        limit = params.get("limit", 10) if params else 10
        
        # 模拟推荐生成
        recommendations = []
        for i in range(limit):
            recommendations.append({
                "question_id": f"q_{i+1}",
                "title": f"推荐题目 {i+1}",
                "confidence": 0.8 + (i % 3) * 0.05,
                "reason": "基于用户学习行为和能力分析"
            })
        
        return {
            "user_id": user_id,
            "recommendations": recommendations,
            "confidence": 0.85,
            "explanation": "基于多Agent协作分析生成的个性化推荐"
        }
    
    async def get_performance_metrics(self) -> Dict[str, Any]:
        """获取性能指标"""
        
        # 更新总体指标
        total_requests = sum(agent.request_count for agent in self.agents.values())
        total_success = sum(agent.success_count for agent in self.agents.values())
        total_errors = sum(agent.error_count for agent in self.agents.values())
        
        self.performance_metrics["overall"].update({
            "total_requests": total_requests,
            "successful_requests": total_success,
            "failed_requests": total_errors,
            "success_rate": total_success / max(total_requests, 1)
        })
        
        # 各Agent性能指标
        by_agent = []
        for agent in self.agents.values():
            agent_metrics = {
                "agent_id": agent.agent_id,
                "name": agent.name,
                "requests": agent.request_count,
                "success": agent.performance["accuracy"],
                "avg_time": agent.performance["response_time"],
                "errors": agent.error_count
            }
            by_agent.append(agent_metrics)
        
        return {
            "overall": self.performance_metrics["overall"],
            "by_agent": by_agent,
            "timestamp": datetime.now().isoformat()
        }
    
    async def get_logs(self, limit: int = 100) -> List[Dict[str, Any]]:
        """获取日志"""
        
        # 返回最新的日志
        return self.logs[-limit:] if len(self.logs) > limit else self.logs
    
    def _log(self, event: str, message: str, level: str = "info"):
        """记录日志"""
        
        log_entry = {
            "timestamp": datetime.now().isoformat(),
            "event": event,
            "message": message,
            "level": level
        }
        
        self.logs.append(log_entry)
        
        # 保持日志大小
        if len(self.logs) > 1000:
            self.logs = self.logs[-500:]  # 保留最新的500条
        
        # 打印到控制台
        log_message = f"[{log_entry['timestamp']}] [{event}] {level.upper()}: {message}"
        if level == "error":
            logger.error(log_message)
        elif level == "warning":
            logger.warning(log_message)
        else:
            logger.info(log_message)
    
    async def _monitoring_task(self):
        """监控任务"""
        
        while True:
            try:
                # 检查Agent状态
                for agent in self.agents.values():
                    if agent.status == AgentStatus.RUNNING:
                        # 模拟检查Agent健康状态
                        if agent.error_count > 100:  # 错误过多
                            self._log("Agent异常", f"{agent.name} 错误过多，需要检查", "warning")
                
                # 更新性能指标
                await self.get_performance_metrics()
                
                # 每30秒执行一次
                await asyncio.sleep(30)
                
            except Exception as e:
                logger.error(f"监控任务异常: {e}")
                await asyncio.sleep(60)  # 异常时等待更长时间