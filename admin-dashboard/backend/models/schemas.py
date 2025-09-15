"""
数据模型定义
"""

from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from datetime import datetime
from enum import Enum

class ProcessingStatus(str, Enum):
    UPLOADED = "uploaded"
    OCR_PROCESSING = "ocr_processing"
    LLM_STANDARDIZING = "llm_standardizing"
    STORING = "storing"
    COMPLETED = "completed"
    FAILED = "failed"

class QuestionType(str, Enum):
    SINGLE_CHOICE = "单选题"
    MULTIPLE_CHOICE = "多选题" 
    TRUE_FALSE = "判断题"
    FILL_BLANK = "填空题"
    SHORT_ANSWER = "简答题"

class QuestionData(BaseModel):
    question_number: int
    title: str = Field(..., max_length=100)
    content: str
    options: List[str] = []
    correct_answer: Optional[str] = None
    explanation: Optional[str] = None
    knowledge_points: List[str] = []
    difficulty: int = Field(..., ge=1, le=5)
    question_type: QuestionType = QuestionType.SINGLE_CHOICE
    year: Optional[int] = None
    session: Optional[str] = None
    confidence: float = Field(..., ge=0.0, le=1.0)
    source: str = "llm_standardized"
    original_text: str = ""
    requires_manual_review: bool = False
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)

class AnalysisResult(BaseModel):
    question_id: str
    title: str
    knowledge_points: List[str]
    difficulty: int
    frequency_score: float
    importance_score: float
    trend: str  # "up", "down", "stable"
    priority: str  # "high", "medium", "low"
    yearly_appearance: Dict[str, int]
    analysis_time: datetime

class AgentStatus(BaseModel):
    agent_id: str
    name: str
    status: str
    uptime: float
    response_time: float
    accuracy: float
    throughput: int
    resources: Dict[str, Any]
    last_activity: datetime
    error_count: int = 0

class CollaborationFlow(BaseModel):
    flow_id: str
    name: str
    description: str
    steps: List[Dict[str, Any]]
    performance: Dict[str, Any]
    
class UserProfile(BaseModel):
    user_id: str
    level: int = 1
    experience: int = 0
    target_exam: Optional[str] = None
    learning_preferences: Dict[str, Any] = {}
    knowledge_mastery: Dict[str, float] = {}
    weak_areas: List[str] = []
    study_time: int = 0  # minutes
    questions_answered: int = 0
    correct_rate: float = 0.0
    last_activity: datetime = Field(default_factory=datetime.now)

class RecommendationRequest(BaseModel):
    user_id: str
    limit: int = Field(default=10, ge=1, le=50)
    difficulty_range: Optional[tuple[int, int]] = None
    knowledge_points: List[str] = []
    exclude_answered: bool = True

class RecommendationResponse(BaseModel):
    user_id: str
    recommendations: List[Dict[str, Any]]
    confidence: float
    explanation: str
    algorithm_used: str
    generation_time: datetime = Field(default_factory=datetime.now)

class ProcessingTask(BaseModel):
    task_id: str
    filename: str
    file_path: str
    status: ProcessingStatus
    progress: float = 0.0
    extracted_questions: int = 0
    standardized_questions: int = 0
    start_time: datetime = Field(default_factory=datetime.now)
    end_time: Optional[datetime] = None
    error_message: Optional[str] = None

class ImportanceAnalysisRequest(BaseModel):
    questions: List[QuestionData]
    weights: Optional[Dict[str, float]] = None

class YearComparisonRequest(BaseModel):
    year1: int
    year2: int
    categories: List[str] = []

class TrendPredictionResponse(BaseModel):
    topic: str
    current_importance: float
    predicted_importance: float
    confidence: float
    reason: str

class SystemHealth(BaseModel):
    overall_status: str
    components: Dict[str, bool]
    performance_metrics: Dict[str, Any]
    timestamp: datetime = Field(default_factory=datetime.now)

class APIResponse(BaseModel):
    status: str
    message: str
    data: Optional[Any] = None
    timestamp: datetime = Field(default_factory=datetime.now)

class ErrorResponse(BaseModel):
    error: str
    detail: str
    timestamp: datetime = Field(default_factory=datetime.now)