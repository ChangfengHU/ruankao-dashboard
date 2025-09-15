'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  Target, 
  Brain, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Settings,
  Play,
  Pause,
  RotateCcw,
  BarChart3,
  Lightbulb,
  Activity
} from 'lucide-react'

// 模拟推荐算法配置数据
const algorithmConfigs = [
  {
    id: 'collaborative_filtering',
    name: '协同过滤推荐',
    description: '基于用户行为相似性进行推荐',
    status: 'active',
    weight: 0.4,
    accuracy: 0.73,
    coverage: 0.68,
    lastUpdated: '2024-08-27 10:30',
    params: {
      minSimilarity: 0.5,
      neighborSize: 20,
      decayFactor: 0.9
    }
  },
  {
    id: 'content_based',
    name: '内容过滤推荐',
    description: '基于题目内容特征和用户偏好',
    status: 'active',
    weight: 0.35,
    accuracy: 0.68,
    coverage: 0.85,
    lastUpdated: '2024-08-27 09:15',
    params: {
      knowledgeWeight: 0.7,
      difficultyWeight: 0.3,
      categoryBoost: 1.2
    }
  },
  {
    id: 'deep_learning',
    name: '深度学习推荐',
    description: '使用神经网络进行复杂特征学习',
    status: 'training',
    weight: 0.25,
    accuracy: 0.81,
    coverage: 0.72,
    lastUpdated: '2024-08-27 08:00',
    params: {
      learningRate: 0.001,
      batchSize: 128,
      epochs: 50
    }
  }
]

// 模拟推荐性能数据
const recommendationMetrics = [
  {
    date: '2024-08-27',
    totalRecommendations: 1250,
    acceptanceRate: 0.68,
    clickThroughRate: 0.45,
    avgConfidence: 0.73,
    userSatisfaction: 4.2
  },
  {
    date: '2024-08-26',
    totalRecommendations: 1180,
    acceptanceRate: 0.72,
    clickThroughRate: 0.48,
    avgConfidence: 0.71,
    userSatisfaction: 4.3
  },
  {
    date: '2024-08-25',
    totalRecommendations: 1320,
    acceptanceRate: 0.65,
    clickThroughRate: 0.42,
    avgConfidence: 0.69,
    userSatisfaction: 4.1
  }
]

// 模拟推荐记录数据
const recentRecommendations = [
  {
    id: '1',
    userId: 'user_001',
    userName: '学习小达人',
    questionId: 'q_001',
    questionTitle: 'UML类图关系详解',
    algorithm: '协同过滤',
    confidence: 0.85,
    reason: '相似用户喜欢此类题目',
    isAccepted: true,
    timestamp: '2024-08-27 10:30:15'
  },
  {
    id: '2',
    userId: 'user_002',
    userName: '码农小白',
    questionId: 'q_002',
    questionTitle: '数据库索引优化',
    algorithm: '内容过滤',
    confidence: 0.72,
    reason: '基于薄弱知识点推荐',
    isAccepted: true,
    timestamp: '2024-08-27 10:28:42'
  },
  {
    id: '3',
    userId: 'user_003',
    userName: '架构师之路',
    questionId: 'q_003',
    questionTitle: '分布式系统设计',
    algorithm: '深度学习',
    confidence: 0.91,
    reason: '基于学习路径优化',
    isAccepted: false,
    timestamp: '2024-08-27 10:25:20'
  }
]

export default function RecommendationsPage() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('')

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">运行中</Badge>
      case 'training':
        return <Badge className="bg-yellow-100 text-yellow-800">训练中</Badge>
      case 'paused':
        return <Badge className="bg-gray-100 text-gray-800">已暂停</Badge>
      default:
        return <Badge variant="outline">未知</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI推荐管理</h1>
        <p className="text-muted-foreground">
          管理AI推荐算法配置、监控性能指标和优化推荐效果
        </p>
      </div>

      {/* 总体统计 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今日推荐数</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,250</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+6%</span> 较昨日增长
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">接受率</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">68%</div>
            <p className="text-xs text-muted-foreground">
              用户接受推荐的比例
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均置信度</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.73</div>
            <p className="text-xs text-muted-foreground">
              推荐准确性预估
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">用户满意度</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2/5</div>
            <p className="text-xs text-muted-foreground">
              用户反馈评分
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 主要内容区 */}
      <Tabs defaultValue="algorithms" className="space-y-4">
        <TabsList>
          <TabsTrigger value="algorithms">算法管理</TabsTrigger>
          <TabsTrigger value="performance">性能监控</TabsTrigger>
          <TabsTrigger value="recommendations">推荐记录</TabsTrigger>
          <TabsTrigger value="settings">系统配置</TabsTrigger>
        </TabsList>

        {/* 算法管理 */}
        <TabsContent value="algorithms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                推荐算法配置
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>算法名称</TableHead>
                    <TableHead>权重</TableHead>
                    <TableHead>准确率</TableHead>
                    <TableHead>覆盖率</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>最后更新</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {algorithmConfigs.map((config) => (
                    <TableRow key={config.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{config.name}</div>
                          <div className="text-sm text-gray-500">
                            {config.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <div className="w-12 h-2 bg-gray-200 rounded mr-2">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${config.weight * 100}%` }}
                            />
                          </div>
                          <span className="text-sm">{Math.round(config.weight * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className="font-medium">{Math.round(config.accuracy * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className="font-medium">{Math.round(config.coverage * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(config.status)}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-500">
                          {config.lastUpdated}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                          {config.status === 'active' ? (
                            <Button variant="ghost" size="sm">
                              <Pause className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button variant="ghost" size="sm">
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 性能监控 */}
        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  推荐接受率趋势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recommendationMetrics.map((metric, index) => (
                    <div key={metric.date} className="flex items-center justify-between">
                      <span className="text-sm">{metric.date}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 h-2 bg-gray-200 rounded">
                          <div 
                            className="h-full bg-green-500 rounded"
                            style={{ width: `${metric.acceptanceRate * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12">
                          {Math.round(metric.acceptanceRate * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  用户满意度变化
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recommendationMetrics.map((metric) => (
                    <div key={metric.date} className="flex items-center justify-between">
                      <span className="text-sm">{metric.date}</span>
                      <div className="flex items-center space-x-2">
                        <div className="text-sm">
                          {'★'.repeat(Math.floor(metric.userSatisfaction))}
                          {'☆'.repeat(5 - Math.floor(metric.userSatisfaction))}
                        </div>
                        <span className="text-sm font-medium w-8">
                          {metric.userSatisfaction}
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
              <CardTitle>算法性能对比</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>算法</TableHead>
                    <TableHead>今日推荐数</TableHead>
                    <TableHead>接受率</TableHead>
                    <TableHead>平均置信度</TableHead>
                    <TableHead>响应时间</TableHead>
                    <TableHead>性能评分</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">协同过滤</TableCell>
                    <TableCell>500</TableCell>
                    <TableCell>72%</TableCell>
                    <TableCell>0.73</TableCell>
                    <TableCell>45ms</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800">优秀</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">内容过滤</TableCell>
                    <TableCell>438</TableCell>
                    <TableCell>68%</TableCell>
                    <TableCell>0.68</TableCell>
                    <TableCell>32ms</TableCell>
                    <TableCell>
                      <Badge className="bg-blue-100 text-blue-800">良好</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">深度学习</TableCell>
                    <TableCell>312</TableCell>
                    <TableCell>81%</TableCell>
                    <TableCell>0.91</TableCell>
                    <TableCell>120ms</TableCell>
                    <TableCell>
                      <Badge className="bg-purple-100 text-purple-800">优秀+</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 推荐记录 */}
        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>最近推荐记录</CardTitle>
                <div className="flex gap-2">
                  <Select value={selectedAlgorithm} onValueChange={setSelectedAlgorithm}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="筛选算法" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">全部算法</SelectItem>
                      <SelectItem value="协同过滤">协同过滤</SelectItem>
                      <SelectItem value="内容过滤">内容过滤</SelectItem>
                      <SelectItem value="深度学习">深度学习</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>用户</TableHead>
                    <TableHead>推荐题目</TableHead>
                    <TableHead>算法</TableHead>
                    <TableHead>置信度</TableHead>
                    <TableHead>推荐理由</TableHead>
                    <TableHead>结果</TableHead>
                    <TableHead>时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentRecommendations.map((rec) => (
                    <TableRow key={rec.id}>
                      <TableCell>
                        <div className="font-medium">{rec.userName}</div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium text-sm truncate">
                            {rec.questionTitle}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{rec.algorithm}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <div className="w-12 h-2 bg-gray-200 rounded mr-2">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${rec.confidence * 100}%` }}
                            />
                          </div>
                          <span className="text-sm">{Math.round(rec.confidence * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-600">{rec.reason}</span>
                      </TableCell>
                      <TableCell>
                        {rec.isAccepted ? (
                          <Badge className="bg-green-100 text-green-800">已接受</Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">已拒绝</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-500">
                          {new Date(rec.timestamp).toLocaleTimeString().slice(0, 5)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 系统配置 */}
        <TabsContent value="settings" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  推荐引擎配置
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">推荐频率</span>
                  <Select defaultValue="realtime">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realtime">实时</SelectItem>
                      <SelectItem value="hourly">每小时</SelectItem>
                      <SelectItem value="daily">每日</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">最大推荐数</span>
                  <Input className="w-20" defaultValue="10" />
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">最小置信度</span>
                  <Input className="w-20" defaultValue="0.6" />
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">A/B测试</span>
                  <Button variant="outline" size="sm">配置</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  优化建议
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-blue-900">
                        提升深度学习权重
                      </div>
                      <div className="text-xs text-blue-700">
                        深度学习算法表现优异，建议增加权重至40%
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Target className="h-4 w-4 text-yellow-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-yellow-900">
                        优化冷启动问题
                      </div>
                      <div className="text-xs text-yellow-700">
                        新用户推荐效果较差，建议增强基于内容的推荐
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Users className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-green-900">
                        用户满意度提升
                      </div>
                      <div className="text-xs text-green-700">
                        整体推荐效果良好，用户接受率稳步提升
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}