'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  TrendingUp, 
  BarChart3, 
  Target, 
  Brain,
  Clock,
  Award,
  ArrowUp,
  ArrowDown,
  Minus,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Eye,
  Calendar,
  BookOpen
} from 'lucide-react'

// 模拟题目重要性分析数据
const questionImportanceData = [
  {
    id: '1',
    title: 'UML类图设计模式',
    knowledgePoints: ['UML建模', '设计模式', '软件工程'],
    difficulty: 4,
    frequencyScore: 0.95,
    importanceScore: 0.92,
    trend: 'up',
    yearlyAppearance: {
      '2023': 3,
      '2022': 2,
      '2021': 2,
      '2020': 1
    },
    recommendationPriority: 'high'
  },
  {
    id: '2',
    title: '数据库事务ACID特性',
    knowledgePoints: ['数据库系统', '事务处理', 'ACID'],
    difficulty: 3,
    frequencyScore: 0.88,
    importanceScore: 0.85,
    trend: 'stable',
    yearlyAppearance: {
      '2023': 2,
      '2022': 2,
      '2021': 2,
      '2020': 2
    },
    recommendationPriority: 'high'
  },
  {
    id: '3',
    title: 'TCP/IP协议栈层次结构',
    knowledgePoints: ['计算机网络', 'TCP/IP', '网络协议'],
    difficulty: 3,
    frequencyScore: 0.76,
    importanceScore: 0.72,
    trend: 'down',
    yearlyAppearance: {
      '2023': 1,
      '2022': 2,
      '2021': 3,
      '2020': 3
    },
    recommendationPriority: 'medium'
  },
  {
    id: '4',
    title: '敏捷开发方法论',
    knowledgePoints: ['敏捷开发', '软件工程', '项目管理'],
    difficulty: 2,
    frequencyScore: 0.82,
    importanceScore: 0.78,
    trend: 'up',
    yearlyAppearance: {
      '2023': 4,
      '2022': 3,
      '2021': 2,
      '2020': 1
    },
    recommendationPriority: 'high'
  }
]

// 年份对比分析数据
const yearComparisonData = {
  '2023_vs_2022': {
    newTopics: [
      { topic: '微服务架构', questions: 5, importance: 0.85 },
      { topic: 'DevOps实践', questions: 3, importance: 0.72 },
      { topic: '容器化技术', questions: 2, importance: 0.68 }
    ],
    trendingTopics: [
      { topic: '敏捷开发', change: '+40%', questions: 8, previousQuestions: 6 },
      { topic: '云计算', change: '+25%', questions: 5, previousQuestions: 4 },
      { topic: '人工智能', change: '+50%', questions: 3, previousQuestions: 2 }
    ],
    decliningTopics: [
      { topic: '传统瀑布模型', change: '-33%', questions: 2, previousQuestions: 3 },
      { topic: '单体架构', change: '-50%', questions: 1, previousQuestions: 2 },
      { topic: '物理部署', change: '-25%', questions: 3, previousQuestions: 4 }
    ],
    stableTopics: [
      { topic: '数据库设计', questions: 12, change: '±0%' },
      { topic: '算法与数据结构', questions: 15, change: '±0%' },
      { topic: '网络安全', questions: 8, change: '±0%' }
    ]
  }
}

// 知识点分布统计
const knowledgeDistribution = [
  { category: '软件工程', questionCount: 35, percentage: 23.3, difficulty: 3.2, importance: 0.85 },
  { category: '数据库系统', questionCount: 28, questionCount: 18.7, difficulty: 3.5, importance: 0.82 },
  { category: '计算机网络', questionCount: 22, percentage: 14.7, difficulty: 3.8, importance: 0.78 },
  { category: '数据结构与算法', questionCount: 20, percentage: 13.3, difficulty: 4.1, importance: 0.88 },
  { category: '操作系统', questionCount: 18, percentage: 12.0, difficulty: 3.6, importance: 0.75 },
  { category: '计算机组成原理', questionCount: 15, percentage: 10.0, difficulty: 3.4, importance: 0.70 },
  { category: '软件测试', questionCount: 12, percentage: 8.0, difficulty: 2.8, importance: 0.68 }
]

// 趋势预测数据
const trendPredictions = [
  {
    topic: '人工智能与机器学习',
    currentImportance: 0.72,
    predictedImportance: 0.89,
    confidence: 0.85,
    reason: '技术发展趋势和行业应用增长'
  },
  {
    topic: '微服务架构',
    currentImportance: 0.68,
    predictedImportance: 0.82,
    confidence: 0.78,
    reason: '企业数字化转型需求'
  },
  {
    topic: '云原生技术',
    currentImportance: 0.65,
    predictedImportance: 0.85,
    confidence: 0.82,
    reason: '云计算普及和容器技术成熟'
  }
]

export default function IntelligentAnalysisPage() {
  const [selectedYear, setSelectedYear] = useState('2023')
  const [comparisonYear, setComparisonYear] = useState('2022')
  const [analysisType, setAnalysisType] = useState('importance')

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <ArrowDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800">高优先级</Badge>
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">中优先级</Badge>
      case 'low':
        return <Badge className="bg-green-100 text-green-800">低优先级</Badge>
      default:
        return <Badge variant="outline">未知</Badge>
    }
  }

  const getDifficultyBadge = (difficulty: number) => {
    if (difficulty <= 2) return <Badge className="bg-green-100 text-green-800">简单</Badge>
    if (difficulty <= 3.5) return <Badge className="bg-yellow-100 text-yellow-800">中等</Badge>
    return <Badge className="bg-red-100 text-red-800">困难</Badge>
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">智能分析引擎</h1>
          <p className="text-muted-foreground">
            第二阶段：题目重要性分析、年份对比和趋势预测
          </p>
        </div>
        
        <div className="flex gap-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2023">2023年</SelectItem>
              <SelectItem value="2022">2022年</SelectItem>
              <SelectItem value="2021">2021年</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            生成报告
          </Button>
        </div>
      </div>

      {/* 分析概览 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">已分析题目</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">
              覆盖7个主要知识领域
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">高优先级题目</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">342</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">重要性&gt;0.8</span> 的题目
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">趋势上升</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">
              热度持续上升的题目
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">分析准确率</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">
              预测准确率持续提升
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 分析内容选项卡 */}
      <Tabs defaultValue="importance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="importance">重要性分析</TabsTrigger>
          <TabsTrigger value="comparison">年份对比</TabsTrigger>
          <TabsTrigger value="distribution">知识点分布</TabsTrigger>
          <TabsTrigger value="trends">趋势预测</TabsTrigger>
        </TabsList>

        {/* 重要性分析 */}
        <TabsContent value="importance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                题目重要性排序
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>题目</TableHead>
                    <TableHead>知识点</TableHead>
                    <TableHead>难度</TableHead>
                    <TableHead>频次评分</TableHead>
                    <TableHead>重要性</TableHead>
                    <TableHead>趋势</TableHead>
                    <TableHead>优先级</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {questionImportanceData.map((question) => (
                    <TableRow key={question.id}>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium truncate">{question.title}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {question.knowledgePoints.slice(0, 2).map((point) => (
                            <Badge key={point} variant="outline" className="text-xs">
                              {point}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getDifficultyBadge(question.difficulty)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${question.frequencyScore * 100}%` }}
                            />
                          </div>
                          <span className="text-sm">{Math.round(question.frequencyScore * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-green-500 rounded"
                              style={{ width: `${question.importanceScore * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{Math.round(question.importanceScore * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {getTrendIcon(question.trend)}
                          <span className="text-sm">
                            {question.trend === 'up' ? '上升' : question.trend === 'down' ? '下降' : '稳定'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getPriorityBadge(question.recommendationPriority)}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 年份对比 */}
        <TabsContent value="comparison" className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023年</SelectItem>
                <SelectItem value="2022">2022年</SelectItem>
              </SelectContent>
            </Select>
            <span className="self-center">vs</span>
            <Select value={comparisonYear} onValueChange={setComparisonYear}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2022">2022年</SelectItem>
                <SelectItem value="2021">2021年</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <ArrowUp className="h-5 w-5" />
                  新兴热点 ({selectedYear}年新增)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {yearComparisonData['2023_vs_2022'].newTopics.map((topic, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <div>
                        <div className="font-medium">{topic.topic}</div>
                        <div className="text-sm text-gray-500">{topic.questions}道题目</div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        重要性: {Math.round(topic.importance * 100)}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <TrendingUp className="h-5 w-5" />
                  上升趋势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {yearComparisonData['2023_vs_2022'].trendingTopics.map((topic, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <div>
                        <div className="font-medium">{topic.topic}</div>
                        <div className="text-sm text-gray-500">
                          {topic.questions}题 (较{comparisonYear}年{topic.previousQuestions}题)
                        </div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        {topic.change}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <ArrowDown className="h-5 w-5" />
                  下降趋势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {yearComparisonData['2023_vs_2022'].decliningTopics.map((topic, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <div>
                        <div className="font-medium">{topic.topic}</div>
                        <div className="text-sm text-gray-500">
                          {topic.questions}题 (较{comparisonYear}年{topic.previousQuestions}题)
                        </div>
                      </div>
                      <Badge className="bg-red-100 text-red-800">
                        {topic.change}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-700">
                  <Minus className="h-5 w-5" />
                  稳定核心
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {yearComparisonData['2023_vs_2022'].stableTopics.map((topic, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">{topic.topic}</div>
                        <div className="text-sm text-gray-500">{topic.questions}道题目</div>
                      </div>
                      <Badge variant="outline">
                        {topic.change}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 知识点分布 */}
        <TabsContent value="distribution" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                知识点分布统计
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>知识领域</TableHead>
                    <TableHead>题目数量</TableHead>
                    <TableHead>占比</TableHead>
                    <TableHead>平均难度</TableHead>
                    <TableHead>重要性评分</TableHead>
                    <TableHead>分布可视化</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {knowledgeDistribution.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.category}</TableCell>
                      <TableCell>{item.questionCount}</TableCell>
                      <TableCell>{item.percentage}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span>{item.difficulty}/5</span>
                          {getDifficultyBadge(item.difficulty)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-purple-500 rounded"
                              style={{ width: `${item.importance * 100}%` }}
                            />
                          </div>
                          <span className="text-sm">{Math.round(item.importance * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="w-20 h-4 bg-gray-200 rounded">
                          <div 
                            className="h-full bg-blue-500 rounded"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 趋势预测 */}
        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                AI趋势预测
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trendPredictions.map((prediction, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-medium text-lg">{prediction.topic}</h4>
                      <Badge className="bg-purple-100 text-purple-800">
                        置信度: {Math.round(prediction.confidence * 100)}%
                      </Badge>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">当前重要性</div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 h-3 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${prediction.currentImportance * 100}%` }}
                            />
                          </div>
                          <span className="font-medium">{Math.round(prediction.currentImportance * 100)}%</span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-500 mb-1">预测重要性</div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 h-3 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-green-500 rounded"
                              style={{ width: `${prediction.predictedImportance * 100}%` }}
                            />
                          </div>
                          <span className="font-medium text-green-600">
                            {Math.round(prediction.predictedImportance * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-3 p-3 bg-gray-50 rounded">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium">预测理由</div>
                          <div className="text-sm text-gray-600">{prediction.reason}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                智能推荐建议
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium text-green-900">优先推荐</h4>
                  </div>
                  <div className="text-sm text-green-700">
                    基于分析结果，建议优先推荐UML设计模式、数据库事务和敏捷开发相关题目，这些知识点重要性评分&gt;85%且呈上升趋势。
                  </div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium text-blue-900">重点关注</h4>
                  </div>
                  <div className="text-sm text-blue-700">
                    人工智能和微服务架构虽然当前占比较小，但预测重要性将显著提升，建议提前布局相关题目内容。
                  </div>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <h4 className="font-medium text-yellow-900">适度调整</h4>
                  </div>
                  <div className="text-sm text-yellow-700">
                    传统技术如物理部署、单体架构等呈下降趋势，可适当减少此类题目在推荐中的权重。
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}