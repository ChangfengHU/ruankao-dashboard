"""
LLM数据标准化服务
使用DeepSeek等LLM进行数据清洗和标准化
"""

import asyncio
import json
import logging
from typing import Dict, Any, List, Optional
import httpx
import time

logger = logging.getLogger(__name__)

class LLMStandardizer:
    def __init__(self):
        # DeepSeek API配置
        self.api_base = "https://api.deepseek.com/v1"
        self.api_key = "your-deepseek-api-key"  # 从环境变量获取
        self.model = "deepseek-chat"
        
        # 处理参数
        self.max_tokens = 2000
        self.temperature = 0.1  # 低温度保证一致性
        self.timeout = 30
        
        # 重试配置
        self.max_retries = 3
        self.retry_delay = 1
        
    async def health_check(self) -> bool:
        """健康检查（简化版，不实际调用API）"""
        try:
            # 简单检查配置是否正确，避免实际API调用造成阻塞
            return (
                self.api_base is not None and 
                self.model is not None and 
                len(self.api_key) > 10  # 基本的API key格式检查
            )
        except Exception as e:
            logger.error(f"LLM标准化器健康检查失败: {e}")
            return False
    
    async def standardize_question(self, raw_question: Dict[str, Any]) -> Dict[str, Any]:
        """标准化单个题目"""
        
        logger.info(f"开始标准化题目: {raw_question.get('question_number', 'unknown')}")
        
        try:
            # 构建标准化提示词
            prompt = self._build_standardization_prompt(raw_question)
            
            # 调用LLM
            response = await self._call_llm(prompt)
            
            # 解析响应
            standardized = self._parse_llm_response(response, raw_question)
            
            logger.info(f"题目标准化完成: {standardized.get('title', 'unknown')}")
            return standardized
            
        except Exception as e:
            logger.error(f"题目标准化失败: {e}")
            # 返回原始数据作为后备
            return self._create_fallback_question(raw_question)
    
    def _build_standardization_prompt(self, raw_question: Dict[str, Any]) -> str:
        """构建标准化提示词"""
        
        raw_text = raw_question.get("original_text", "")
        question_number = raw_question.get("question_number", 0)
        
        prompt = f"""
请将以下OCR识别的软考题目数据标准化为JSON格式。

原始OCR文本：
{raw_text}

要求：
1. 提取题目标题（简短概括，10字以内）
2. 提取完整题目内容
3. 提取所有选项（A、B、C、D格式）
4. 识别正确答案（如果文本中包含）
5. 提取或生成答案解析
6. 识别知识点（2-4个关键词）
7. 评估难度等级（1-5，1最简单5最难）
8. 判断题型（单选题、多选题、判断题、填空题、简答题）

输出JSON格式：
{{
    "question_number": {question_number},
    "title": "题目简短标题",
    "content": "完整题目内容",
    "options": ["A. 选项1", "B. 选项2", "C. 选项3", "D. 选项4"],
    "correct_answer": "A",
    "explanation": "答案解析",
    "knowledge_points": ["知识点1", "知识点2"],
    "difficulty": 3,
    "question_type": "单选题",
    "year": null,
    "session": null,
    "confidence": 0.95
}}

注意：
- 如果无法确定某个字段，设为null
- knowledge_points必须是软考相关的技术术语
- difficulty基于题目复杂度和所需知识深度评估
- confidence表示标准化的置信度(0-1)

请只返回JSON，不要其他内容。
        """
        
        return prompt.strip()
    
    async def _call_llm(self, prompt: str) -> str:
        """调用LLM API"""
        
        for attempt in range(self.max_retries):
            try:
                async with httpx.AsyncClient(timeout=self.timeout) as client:
                    response = await client.post(
                        f"{self.api_base}/chat/completions",
                        headers={
                            "Authorization": f"Bearer {self.api_key}",
                            "Content-Type": "application/json"
                        },
                        json={
                            "model": self.model,
                            "messages": [
                                {
                                    "role": "system",
                                    "content": "你是一个专业的软考题目标准化专家，擅长将OCR识别的文本转换为结构化的题目数据。"
                                },
                                {
                                    "role": "user",
                                    "content": prompt
                                }
                            ],
                            "max_tokens": self.max_tokens,
                            "temperature": self.temperature,
                            "response_format": {"type": "json_object"}
                        }
                    )
                    
                    if response.status_code == 200:
                        result = response.json()
                        return result["choices"][0]["message"]["content"]
                    else:
                        logger.error(f"LLM API调用失败: {response.status_code}, {response.text}")
                        raise Exception(f"API调用失败: {response.status_code}")
                        
            except Exception as e:
                logger.warning(f"LLM调用失败 (尝试 {attempt + 1}/{self.max_retries}): {e}")
                if attempt < self.max_retries - 1:
                    await asyncio.sleep(self.retry_delay * (attempt + 1))
                else:
                    raise e
    
    def _parse_llm_response(self, response: str, raw_question: Dict[str, Any]) -> Dict[str, Any]:
        """解析LLM响应"""
        
        try:
            # 解析JSON
            data = json.loads(response)
            
            # 验证必要字段
            required_fields = ["title", "content", "difficulty", "question_type"]
            for field in required_fields:
                if field not in data or data[field] is None:
                    logger.warning(f"缺少必要字段: {field}")
            
            # 标准化数据
            standardized = {
                "question_number": data.get("question_number", raw_question.get("question_number", 0)),
                "title": data.get("title", "")[:50],  # 限制标题长度
                "content": data.get("content", ""),
                "options": data.get("options", []),
                "correct_answer": data.get("correct_answer"),
                "explanation": data.get("explanation"),
                "knowledge_points": data.get("knowledge_points", []),
                "difficulty": max(1, min(5, data.get("difficulty", 3))),  # 限制在1-5范围
                "question_type": data.get("question_type", "单选题"),
                "year": data.get("year"),
                "session": data.get("session"),
                "confidence": max(0.0, min(1.0, data.get("confidence", 0.8))),  # 限制在0-1范围
                "source": "llm_standardized",
                "original_text": raw_question.get("original_text", ""),
                "processing_time": time.time()
            }
            
            return standardized
            
        except json.JSONDecodeError as e:
            logger.error(f"JSON解析失败: {e}, 响应: {response[:200]}")
            raise Exception("LLM响应格式错误")
        except Exception as e:
            logger.error(f"响应解析失败: {e}")
            raise e
    
    def _create_fallback_question(self, raw_question: Dict[str, Any]) -> Dict[str, Any]:
        """创建后备题目（当LLM处理失败时）"""
        
        return {
            "question_number": raw_question.get("question_number", 0),
            "title": f"题目 {raw_question.get('question_number', 'unknown')}",
            "content": raw_question.get("content", raw_question.get("original_text", "")),
            "options": raw_question.get("options", []),
            "correct_answer": None,
            "explanation": "需要人工审核",
            "knowledge_points": ["待分类"],
            "difficulty": 3,
            "question_type": "未知",
            "year": None,
            "session": None,
            "confidence": 0.3,
            "source": "fallback",
            "original_text": raw_question.get("original_text", ""),
            "processing_time": time.time(),
            "requires_manual_review": True
        }
    
    async def batch_standardize(self, raw_questions: List[Dict[str, Any]], batch_size: int = 5) -> List[Dict[str, Any]]:
        """批量标准化题目"""
        
        logger.info(f"开始批量标准化，总计{len(raw_questions)}道题目")
        
        standardized_questions = []
        
        # 分批处理，避免API限制
        for i in range(0, len(raw_questions), batch_size):
            batch = raw_questions[i:i + batch_size]
            
            # 并发处理批次内的题目
            tasks = [self.standardize_question(question) for question in batch]
            batch_results = await asyncio.gather(*tasks, return_exceptions=True)
            
            # 处理结果
            for result in batch_results:
                if isinstance(result, Exception):
                    logger.error(f"批处理中的题目失败: {result}")
                    continue
                else:
                    standardized_questions.append(result)
            
            # 批次间延迟，避免API限制
            if i + batch_size < len(raw_questions):
                await asyncio.sleep(1)
            
            logger.info(f"完成批次 {i//batch_size + 1}, 已处理 {min(i + batch_size, len(raw_questions))}/{len(raw_questions)}")
        
        logger.info(f"批量标准化完成，成功处理{len(standardized_questions)}道题目")
        return standardized_questions
    
    async def quality_check(self, standardized_question: Dict[str, Any]) -> Dict[str, Any]:
        """质量检查"""
        
        issues = []
        score = 1.0
        
        # 检查必要字段
        if not standardized_question.get("title"):
            issues.append("缺少题目标题")
            score -= 0.2
        
        if not standardized_question.get("content"):
            issues.append("缺少题目内容")
            score -= 0.3
        
        if not standardized_question.get("knowledge_points"):
            issues.append("缺少知识点")
            score -= 0.2
        
        # 检查选项格式
        options = standardized_question.get("options", [])
        if options:
            option_pattern = r'^[A-D]\..*'
            import re
            valid_options = sum(1 for opt in options if re.match(option_pattern, opt))
            if valid_options != len(options):
                issues.append("选项格式不标准")
                score -= 0.1
        
        # 检查置信度
        confidence = standardized_question.get("confidence", 0)
        if confidence < 0.7:
            issues.append("LLM处理置信度较低")
            score -= 0.2
        
        return {
            "quality_score": max(0.0, score),
            "issues": issues,
            "requires_manual_review": score < 0.7 or len(issues) > 2
        }