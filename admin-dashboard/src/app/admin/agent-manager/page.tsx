'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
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
  Bot, 
  Brain, 
  Users, 
  Target, 
  Activity,
  Play,
  Pause,
  Settings,
  RefreshCw,
  Eye,
  Edit,
  AlertCircle,
  CheckCircle,
  Clock,
  Zap,
  Network,
  BarChart3,
  MessageSquare,
  Lightbulb
} from 'lucide-react'

// 模拟Agent数据
const agents = [
  {
    id: 'question_analysis_agent',
    name: '题目分析Agent',
    type: 'analysis',
    status: 'running',
    description: '负责深度分析题目特征、知识点提取和难度评估',
    capabilities: ['知识点提取', '难度评估', '重要性分析', '趋势预测'],
    performance: {
      uptime: '99.8%',
      responseTime: 1.2,
      accuracy: 0.94,
      throughput: 150 // 每分钟处理题目数
    },
    resources: {
      cpu: 45,
      memory: 2.1,
      gpu: 78
    },
    lastActivity: '2024-08-27 10:30:15'
  },
  {
    id: 'user_profile_agent',
    name: '用户画像Agent', 
    type: 'profiling',
    status: 'running',
    description: '构建用户学习画像、行为分析和能力评估',
    capabilities: ['学习行为分析', '知识掌握度评估', '学习偏好识别', '能力模型构建'],
    performance: {
      uptime: '99.5%',
      responseTime: 0.8,
      accuracy: 0.89,
      throughput: 200 // 每分钟处理用户数
    },
    resources: {
      cpu: 32,
      memory: 1.8,
      gpu: 0
    },
    lastActivity: '2024-08-27 10:29:42'
  },
  {
    id: 'recommendation_agent',
    name: '推荐Agent',
    type: 'recommendation',
    status: 'running',
    description: '基于用户画像和题目分析生成个性化推荐',
    capabilities: ['协同过滤', '内容过滤', '深度推荐', '实时排序'],
    performance: {
      uptime: '99.9%',
      responseTime: 2.1,
      accuracy: 0.87,
      throughput: 500 // 每分钟推荐次数
    },
    resources: {
      cpu: 58,
      memory: 3.2,
      gpu: 92
    },
    lastActivity: '2024-08-27 10:30:03'
  },
  {
    id: 'quality_assurance_agent',
    name: '质量保证Agent',
    type: 'qa',
    status: 'idle',
    description: '监控系统质量、检测异常和优化建议',
    capabilities: ['质量监控', '异常检测', '性能优化', '报告生成'],
    performance: {
      uptime: '98.2%',
      responseTime: 0.5,
      accuracy: 0.91,
      throughput: 50 // 每分钟检测次数
    },
    resources: {
      cpu: 15,
      memory: 0.9,
      gpu: 0
    },
    lastActivity: '2024-08-27 10:25:18'
  }
]

// Agent协作流程数据
const collaborationFlows = [
  {
    id: 'personal_recommendation_flow',
    name: '个性化推荐流程',
    description: '用户画像Agent + 题目分析Agent + 推荐Agent协作',
    steps: [
      { agent: 'user_profile_agent', action: '分析用户行为和能力', status: 'completed' },
      { agent: 'question_analysis_agent', action: '筛选合适难度题目', status: 'completed' },
      { agent: 'recommendation_agent', action: '生成个性化推荐', status: 'running' },
      { agent: 'quality_assurance_agent', action: '质量检查和优化', status: 'pending' }
    ],
    performance: {
      successRate: 0.92,
      averageTime: 3.5,
      dailyExecutions: 2450
    }
  },
  {
    id: 'content_analysis_flow', 
    name: '内容分析流程',
    description: '新题目导入后的全面分析流程',
    steps: [
      { agent: 'question_analysis_agent', action: '提取题目特征', status: 'completed' },
      { agent: 'question_analysis_agent', action: '评估重要性和难度', status: 'completed' },
      { agent: 'quality_assurance_agent', action: '质量验证', status: 'completed' }
    ],
    performance: {
      successRate: 0.96,
      averageTime: 2.1,
      dailyExecutions: 150
    }
  }
]

// Agent性能监控数据
const performanceMetrics = {
  overall: {
    totalRequests: 15680,
    successfulRequests: 14542,
    failedRequests: 1138,
    averageResponseTime: 1.4,
    peakResponseTime: 8.2,
    uptime: 99.6
  },
  byAgent: agents.map(agent => ({
    agentId: agent.id,
    name: agent.name,
    requests: Math.floor(Math.random() * 5000) + 1000,
    success: Math.random() * 0.1 + 0.9,
    avgTime: agent.performance.responseTime,
    errors: Math.floor(Math.random() * 50) + 10
  }))
}

export default function AgentManagerPage() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null)
  const [selectedFlow, setSelectedFlow] = useState<string | null>(null)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running':
        return <Badge className="bg-green-100 text-green-800">运行中</Badge>
      case 'idle':
        return <Badge className="bg-yellow-100 text-yellow-800">空闲</Badge>
      case 'paused':
        return <Badge className="bg-gray-100 text-gray-800">暂停</Badge>
      case 'error':
        return <Badge className="bg-red-100 text-red-800">错误</Badge>
      default:
        return <Badge variant="outline">未知</Badge>
    }
  }

  const getStepStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'running':
        return <Clock className="h-4 w-4 text-blue-600 animate-spin" />
      case 'pending':
        return <Clock className="h-4 w-4 text-gray-400" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getAgentTypeIcon = (type: string) => {
    switch (type) {
      case 'analysis':
        return <Brain className="h-5 w-5 text-purple-600" />
      case 'profiling':
        return <Users className="h-5 w-5 text-blue-600" />
      case 'recommendation':
        return <Target className="h-5 w-5 text-green-600" />
      case 'qa':
        return <CheckCircle className="h-5 w-5 text-orange-600" />
      default:
        return <Bot className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Agent管理中心</h1>
          <p className="text-muted-foreground">
            第三阶段：多Agent协作系统监控和管理
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            刷新状态
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">
                <Bot className="h-4 w-4 mr-2" />
                部署Agent
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>部署新Agent</DialogTitle>
                <DialogDescription>
                  配置和部署新的AI Agent
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="agentName" className="text-right">Agent名称</Label>
                  <Input id="agentName" placeholder="输入Agent名称" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="agentType" className="text-right">类型</Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择Agent类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="analysis">分析Agent</SelectItem>
                      <SelectItem value="profiling">画像Agent</SelectItem>
                      <SelectItem value="recommendation">推荐Agent</SelectItem>
                      <SelectItem value="qa">质量保证Agent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end">
                <Button>部署</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 系统概览 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活跃Agent</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{agents.filter(a => a.status === 'running').length}</div>
            <p className="text-xs text-muted-foreground">
              总数: {agents.length} | 空闲: {agents.filter(a => a.status === 'idle').length}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">系统可用性</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.overall.uptime}%</div>
            <p className="text-xs text-muted-foreground">
              平均响应时间: {performanceMetrics.overall.averageResponseTime}s
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今日请求</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.overall.totalRequests.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              成功: {performanceMetrics.overall.successfulRequests.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">协作流程</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{collaborationFlows.length}</div>
            <p className="text-xs text-muted-foreground">
              运行中: {collaborationFlows.filter(f => f.steps.some(s => s.status === 'running')).length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 主要内容选项卡 */}
      <Tabs defaultValue="agents" className="space-y-4">
        <TabsList>
          <TabsTrigger value="agents">Agent管理</TabsTrigger>
          <TabsTrigger value="collaboration">协作流程</TabsTrigger>
          <TabsTrigger value="performance">性能监控</TabsTrigger>
          <TabsTrigger value="logs">日志分析</TabsTrigger>
        </TabsList>

        {/* Agent管理 */}
        <TabsContent value="agents" className="space-y-4">
          <div className="grid gap-4">
            {agents.map((agent) => (
              <Card key={agent.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      {getAgentTypeIcon(agent.type)}
                      <div>
                        <CardTitle className="text-lg">{agent.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{agent.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(agent.status)}
                      <div className="flex gap-1">
                        {agent.status === 'running' ? (
                          <Button variant="ghost" size="sm">
                            <Pause className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    {/* 能力展示 */}
                    <div>
                      <h4 className="font-medium mb-2">核心能力</h4>
                      <div className="flex flex-wrap gap-1">
                        {agent.capabilities.map((capability) => (
                          <Badge key={capability} variant="outline" className="text-xs">
                            {capability}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    {/* 性能指标 */}
                    <div>
                      <h4 className="font-medium mb-2">性能指标</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">可用性:</span>
                          <span className="font-medium">{agent.performance.uptime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">响应时间:</span>
                          <span className="font-medium">{agent.performance.responseTime}s</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">准确率:</span>
                          <span className="font-medium">{Math.round(agent.performance.accuracy * 100)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">吞吐量:</span>
                          <span className="font-medium">{agent.performance.throughput}/min</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* 资源使用 */}
                    <div>
                      <h4 className="font-medium mb-2">资源使用</h4>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-sm">
                            <span>CPU</span>
                            <span>{agent.resources.cpu}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${agent.resources.cpu}%` }}
                            />
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm">
                            <span>内存</span>
                            <span>{agent.resources.memory}GB</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-green-500 rounded"
                              style={{ width: `${(agent.resources.memory / 4) * 100}%` }}
                            />
                          </div>
                        </div>
                        
                        {agent.resources.gpu > 0 && (
                          <div>
                            <div className="flex justify-between text-sm">
                              <span>GPU</span>
                              <span>{agent.resources.gpu}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded">
                              <div 
                                className="h-full bg-purple-500 rounded"
                                style={{ width: `${agent.resources.gpu}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">最后活动时间:</span>
                      <span>{agent.lastActivity}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 协作流程 */}
        <TabsContent value="collaboration" className="space-y-4">
          <div className="grid gap-4">
            {collaborationFlows.map((flow) => (
              <Card key={flow.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Network className="h-5 w-5" />
                        {flow.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{flow.description}</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">
                      成功率: {Math.round(flow.performance.successRate * 100)}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 流程步骤 */}
                    <div>
                      <h4 className="font-medium mb-3">执行步骤</h4>
                      <div className="space-y-3">
                        {flow.steps.map((step, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                            {getStepStatusIcon(step.status)}
                            <div className="flex-1">
                              <div className="font-medium text-sm">
                                {agents.find(a => a.id === step.agent)?.name}
                              </div>
                              <div className="text-sm text-gray-500">{step.action}</div>
                            </div>
                            <Badge 
                              className={
                                step.status === 'completed' ? 'bg-green-100 text-green-800' :
                                step.status === 'running' ? 'bg-blue-100 text-blue-800' :
                                step.status === 'failed' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-800'
                              }
                            >
                              {step.status === 'completed' ? '已完成' :
                               step.status === 'running' ? '运行中' :
                               step.status === 'failed' ? '失败' : '等待中'}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* 性能指标 */}
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round(flow.performance.successRate * 100)}%
                        </div>
                        <div className="text-sm text-gray-500">成功率</div>
                      </div>
                      
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {flow.performance.averageTime}s
                        </div>
                        <div className="text-sm text-gray-500">平均时长</div>
                      </div>
                      
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          {flow.performance.dailyExecutions}
                        </div>
                        <div className="text-sm text-gray-500">日执行次数</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 性能监控 */}
        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  系统整体性能
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="text-sm text-gray-500">总请求数</div>
                      <div className="text-2xl font-bold">
                        {performanceMetrics.overall.totalRequests.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">成功请求</div>
                      <div className="text-2xl font-bold text-green-600">
                        {performanceMetrics.overall.successfulRequests.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="text-sm text-gray-500">失败请求</div>
                      <div className="text-2xl font-bold text-red-600">
                        {performanceMetrics.overall.failedRequests.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">系统可用性</div>
                      <div className="text-2xl font-bold text-blue-600">
                        {performanceMetrics.overall.uptime}%
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-gray-500 mb-1">响应时间分布</div>
                    <div className="flex justify-between text-sm">
                      <span>平均: {performanceMetrics.overall.averageResponseTime}s</span>
                      <span>峰值: {performanceMetrics.overall.peakResponseTime}s</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded mt-1">
                      <div className="h-full bg-blue-500 rounded" style={{ width: '75%' }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Agent性能对比
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Agent</TableHead>
                      <TableHead>请求数</TableHead>
                      <TableHead>成功率</TableHead>
                      <TableHead>响应时间</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {performanceMetrics.byAgent.map((metric) => (
                      <TableRow key={metric.agentId}>
                        <TableCell className="font-medium">{metric.name}</TableCell>
                        <TableCell>{metric.requests.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span className="mr-2">{Math.round(metric.success * 100)}%</span>
                            <div className="w-12 h-2 bg-gray-200 rounded">
                              <div 
                                className="h-full bg-green-500 rounded"
                                style={{ width: `${metric.success * 100}%` }}
                              />
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{metric.avgTime}s</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 日志分析 */}
        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                实时日志流
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 font-mono text-sm bg-black text-green-400 p-4 rounded-lg h-80 overflow-y-auto">
                <div>[2024-08-27 10:30:15] [推荐Agent] INFO: 生成用户 user_001 的推荐列表，包含15道题目</div>
                <div>[2024-08-27 10:30:12] [题目分析Agent] INFO: 分析题目 q_1245，知识点: [UML, 设计模式]，难度: 4</div>
                <div>[2024-08-27 10:30:10] [用户画像Agent] INFO: 更新用户 user_002 画像，学习偏好: 数据库系统</div>
                <div>[2024-08-27 10:30:08] [推荐Agent] INFO: 协作流程启动，涉及3个Agent</div>
                <div>[2024-08-27 10:30:05] [质量保证Agent] WARN: 检测到推荐准确率下降，当前85.2%</div>
                <div>[2024-08-27 10:30:03] [题目分析Agent] INFO: 完成批量分析，处理50道题目，平均置信度0.94</div>
                <div>[2024-08-27 10:30:01] [用户画像Agent] INFO: 学习行为分析完成，识别到用户薄弱知识点</div>
                <div>[2024-08-27 10:29:58] [推荐Agent] INFO: 推荐算法更新，采用混合策略</div>
                <div>[2024-08-27 10:29:55] [质量保证Agent] INFO: 系统健康检查通过，所有Agent正常运行</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                智能诊断建议
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium text-green-900">系统健康</h4>
                  </div>
                  <div className="text-sm text-green-700">
                    所有Agent运行正常，系统整体性能良好。推荐Agent的准确率达到87%，超过预期目标。
                  </div>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    <h4 className="font-medium text-yellow-900">优化建议</h4>
                  </div>
                  <div className="text-sm text-yellow-700">
                    题目分析Agent的响应时间偏高，建议优化算法或增加计算资源。用户画像Agent可考虑使用缓存提升性能。
                  </div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium text-blue-900">扩展建议</h4>
                  </div>
                  <div className="text-sm text-blue-700">
                    可考虑增加学习路径规划Agent，进一步提升个性化推荐效果。建议部署A/B测试Agent进行效果对比。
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