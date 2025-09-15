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
  BarChart3, 
  TrendingUp, 
  Users, 
  BookOpen, 
  MessageSquare,
  Calendar,
  Download,
  RefreshCw,
  Target,
  Clock,
  Award
} from 'lucide-react'

// 模拟用户学习分析数据
const userLearningStats = [
  {
    date: '2024-08-27',
    newUsers: 45,
    activeUsers: 2341,
    questionsAnswered: 12580,
    avgSessionTime: 18.5,
    retentionRate: 0.73
  },
  {
    date: '2024-08-26',
    newUsers: 38,
    activeUsers: 2198,
    questionsAnswered: 11920,
    avgSessionTime: 17.2,
    retentionRate: 0.71
  },
  {
    date: '2024-08-25',
    newUsers: 52,
    activeUsers: 2456,
    questionsAnswered: 13240,
    avgSessionTime: 19.8,
    retentionRate: 0.75
  },
  {
    date: '2024-08-24',
    newUsers: 41,
    activeUsers: 2089,
    questionsAnswered: 11456,
    avgSessionTime: 16.9,
    retentionRate: 0.68
  },
  {
    date: '2024-08-23',
    newUsers: 49,
    activeUsers: 2334,
    questionsAnswered: 12890,
    avgSessionTime: 18.1,
    retentionRate: 0.72
  }
]

// 科目表现分析
const subjectPerformance = [
  {
    subject: '软件工程',
    totalQuestions: 1250,
    totalAnswers: 15680,
    avgCorrectRate: 0.72,
    avgDifficulty: 3.2,
    popularityRank: 1
  },
  {
    subject: '数据库系统',
    totalQuestions: 980,
    totalAnswers: 12450,
    avgCorrectRate: 0.68,
    avgDifficulty: 3.1,
    popularityRank: 2
  },
  {
    subject: '计算机网络',
    totalQuestions: 856,
    totalAnswers: 10890,
    avgCorrectRate: 0.65,
    avgDifficulty: 3.5,
    popularityRank: 3
  },
  {
    subject: '数据结构与算法',
    totalQuestions: 742,
    totalAnswers: 9680,
    avgCorrectRate: 0.61,
    avgDifficulty: 3.8,
    popularityRank: 4
  },
  {
    subject: '操作系统',
    totalQuestions: 634,
    totalAnswers: 7890,
    avgCorrectRate: 0.69,
    avgDifficulty: 3.3,
    popularityRank: 5
  }
]

// 学习效果分析
const learningEffectiveness = [
  {
    level: '初级 (1-5)',
    userCount: 3240,
    avgCorrectRate: 0.58,
    avgStudyTime: 12.5,
    progressRate: 0.65
  },
  {
    level: '中级 (6-15)',
    userCount: 2890,
    avgCorrectRate: 0.72,
    avgStudyTime: 18.3,
    progressRate: 0.73
  },
  {
    level: '高级 (16-25)',
    userCount: 1560,
    avgCorrectRate: 0.81,
    avgStudyTime: 25.1,
    progressRate: 0.68
  },
  {
    level: '专家 (26+)',
    userCount: 420,
    avgCorrectRate: 0.89,
    avgStudyTime: 31.8,
    progressRate: 0.58
  }
]

// AI对话效果分析
const aiConversationStats = [
  {
    topic: '软件工程',
    conversationCount: 1580,
    avgDuration: 285,
    avgSatisfaction: 4.3,
    resolutionRate: 0.85
  },
  {
    topic: '数据库系统',
    conversationCount: 1240,
    avgDuration: 312,
    avgSatisfaction: 4.1,
    resolutionRate: 0.82
  },
  {
    topic: '计算机网络',
    conversationCount: 980,
    avgDuration: 298,
    avgSatisfaction: 4.0,
    resolutionRate: 0.79
  },
  {
    topic: '学习方法咨询',
    conversationCount: 650,
    avgDuration: 425,
    avgSatisfaction: 4.5,
    resolutionRate: 0.91
  }
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7days')
  const [selectedMetric, setSelectedMetric] = useState('users')

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getDifficultyBadge = (difficulty: number) => {
    if (difficulty <= 2) return <Badge className="bg-green-100 text-green-800">简单</Badge>
    if (difficulty <= 3.5) return <Badge className="bg-yellow-100 text-yellow-800">中等</Badge>
    return <Badge className="bg-red-100 text-red-800">困难</Badge>
  }

  const getPopularityBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return <Badge className="bg-gold-100 text-gold-800">🥇 最热门</Badge>
      case 2:
        return <Badge className="bg-silver-100 text-silver-800">🥈 第2名</Badge>
      case 3:
        return <Badge className="bg-bronze-100 text-bronze-800">🥉 第3名</Badge>
      default:
        return <Badge variant="outline">第{rank}名</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* 页面标题和操作 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">数据分析</h1>
          <p className="text-muted-foreground">
            深入分析用户学习行为、系统性能和教学效果
          </p>
        </div>
        
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">近7天</SelectItem>
              <SelectItem value="30days">近30天</SelectItem>
              <SelectItem value="90days">近3个月</SelectItem>
              <SelectItem value="1year">近1年</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            刷新数据
          </Button>
          
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" />
            导出报告
          </Button>
        </div>
      </div>

      {/* 核心指标概览 */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总用户数</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,562</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> 本月增长
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今日活跃</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,341</div>
            <p className="text-xs text-muted-foreground">
              活跃率: 27.3%
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">题目总数</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,462</div>
            <p className="text-xs text-muted-foreground">
              覆盖15个科目
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI对话数</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,450</div>
            <p className="text-xs text-muted-foreground">
              平均满意度: 4.2/5
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">学习时长</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18.5分</div>
            <p className="text-xs text-muted-foreground">
              平均每次会话
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">留存率</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">73%</div>
            <p className="text-xs text-muted-foreground">
              7日留存率
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 详细分析 */}
      <Tabs defaultValue="learning" className="space-y-4">
        <TabsList>
          <TabsTrigger value="learning">学习分析</TabsTrigger>
          <TabsTrigger value="subjects">科目分析</TabsTrigger>
          <TabsTrigger value="effectiveness">效果分析</TabsTrigger>
          <TabsTrigger value="ai">AI分析</TabsTrigger>
          <TabsTrigger value="trends">趋势分析</TabsTrigger>
        </TabsList>

        {/* 学习分析 */}
        <TabsContent value="learning" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  用户活跃度趋势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userLearningStats.slice(0, 5).map((stat) => (
                    <div key={stat.date} className="flex items-center justify-between">
                      <span className="text-sm">{stat.date}</span>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">{stat.activeUsers.toLocaleString()}</div>
                          <div className="text-xs text-gray-500">活跃用户</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{stat.newUsers}</div>
                          <div className="text-xs text-gray-500">新用户</div>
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
                  <Clock className="h-5 w-5" />
                  学习时长分布
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userLearningStats.slice(0, 5).map((stat) => (
                    <div key={stat.date} className="flex items-center justify-between">
                      <span className="text-sm">{stat.date}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 h-2 bg-gray-200 rounded">
                          <div 
                            className="h-full bg-blue-500 rounded"
                            style={{ width: `${(stat.avgSessionTime / 30) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12">
                          {stat.avgSessionTime}分
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>答题活跃度统计</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-5">
                {userLearningStats.slice(0, 5).map((stat) => (
                  <div key={stat.date} className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {stat.questionsAnswered.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">{stat.date}</div>
                    <div className="text-xs text-gray-400">
                      留存率: {Math.round(stat.retentionRate * 100)}%
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 科目分析 */}
        <TabsContent value="subjects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                科目表现分析
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subjectPerformance.map((subject) => (
                  <div key={subject.subject} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{subject.subject}</h4>
                        {getPopularityBadge(subject.popularityRank)}
                      </div>
                      {getDifficultyBadge(subject.avgDifficulty)}
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">题目数量</div>
                        <div className="font-medium">{subject.totalQuestions}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">总答题次数</div>
                        <div className="font-medium">{subject.totalAnswers.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">平均正确率</div>
                        <div className="font-medium">{Math.round(subject.avgCorrectRate * 100)}%</div>
                      </div>
                      <div>
                        <div className="text-gray-500">平均难度</div>
                        <div className="font-medium">{subject.avgDifficulty}/5</div>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="w-full h-2 bg-gray-200 rounded">
                        <div 
                          className="h-full bg-green-500 rounded"
                          style={{ width: `${subject.avgCorrectRate * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 效果分析 */}
        <TabsContent value="effectiveness" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                不同等级用户学习效果
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {learningEffectiveness.map((level) => (
                  <div key={level.level} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium">{level.level}</h4>
                      <Badge variant="outline">{level.userCount}人</Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">平均正确率</div>
                        <div className="font-medium text-lg">
                          {Math.round(level.avgCorrectRate * 100)}%
                        </div>
                        <div className="w-full h-1 bg-gray-200 rounded mt-1">
                          <div 
                            className="h-full bg-blue-500 rounded"
                            style={{ width: `${level.avgCorrectRate * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-gray-500">平均学习时长</div>
                        <div className="font-medium text-lg">{level.avgStudyTime}分/天</div>
                        <div className="w-full h-1 bg-gray-200 rounded mt-1">
                          <div 
                            className="h-full bg-green-500 rounded"
                            style={{ width: `${(level.avgStudyTime / 40) * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-gray-500">进步速度</div>
                        <div className="font-medium text-lg">
                          {Math.round(level.progressRate * 100)}%
                        </div>
                        <div className="w-full h-1 bg-gray-200 rounded mt-1">
                          <div 
                            className="h-full bg-purple-500 rounded"
                            style={{ width: `${level.progressRate * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI分析 */}
        <TabsContent value="ai" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                AI对话效果分析
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiConversationStats.map((stat) => (
                  <div key={stat.topic} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium">{stat.topic}</h4>
                      <Badge variant="outline">{stat.conversationCount}次对话</Badge>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">平均时长</div>
                        <div className="font-medium">{formatDuration(stat.avgDuration)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">满意度</div>
                        <div className="font-medium">
                          {stat.avgSatisfaction}/5
                          <span className="ml-2">
                            {'★'.repeat(Math.floor(stat.avgSatisfaction))}
                            {'☆'.repeat(5 - Math.floor(stat.avgSatisfaction))}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500">解决率</div>
                        <div className="font-medium">{Math.round(stat.resolutionRate * 100)}%</div>
                      </div>
                      <div>
                        <div className="text-gray-500">效果评级</div>
                        <div className="font-medium">
                          {stat.resolutionRate >= 0.85 ? (
                            <Badge className="bg-green-100 text-green-800">优秀</Badge>
                          ) : stat.resolutionRate >= 0.7 ? (
                            <Badge className="bg-blue-100 text-blue-800">良好</Badge>
                          ) : (
                            <Badge className="bg-yellow-100 text-yellow-800">待改善</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="text-xs text-gray-500 mb-1">解决率</div>
                      <div className="w-full h-2 bg-gray-200 rounded">
                        <div 
                          className="h-full bg-green-500 rounded"
                          style={{ width: `${stat.resolutionRate * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 趋势分析 */}
        <TabsContent value="trends" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>用户增长趋势</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center text-gray-500">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                    <p>用户增长趋势图</p>
                    <p className="text-sm">（数据可视化图表）</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>学习活跃度热力图</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center text-gray-500">
                    <Calendar className="h-12 w-12 mx-auto mb-2" />
                    <p>学习活跃度热力图</p>
                    <p className="text-sm">（时间分布可视化）</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>综合趋势预测</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium text-blue-900">用户增长预测</h4>
                  </div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">+15%</div>
                  <div className="text-sm text-blue-700">预计下月新增用户增长15%</div>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium text-green-900">学习效果提升</h4>
                  </div>
                  <div className="text-2xl font-bold text-green-600 mb-1">+8%</div>
                  <div className="text-sm text-green-700">整体正确率预计提升8%</div>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-5 w-5 text-purple-600" />
                    <h4 className="font-medium text-purple-900">AI交互优化</h4>
                  </div>
                  <div className="text-2xl font-bold text-purple-600 mb-1">4.5/5</div>
                  <div className="text-sm text-purple-700">AI满意度目标值</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}