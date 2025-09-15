'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Search, Eye, MessageSquare, Calendar, Clock, User, Bot, Trash2 } from 'lucide-react'

// 模拟对话数据
const mockConversations = [
  {
    id: '1',
    sessionId: 'sess_001',
    userId: 'user_001',
    userName: '学习小达人',
    userAvatar: '',
    questionId: 'q_001',
    questionTitle: 'UML类图关系',
    startTime: '2024-08-27 10:30:15',
    endTime: '2024-08-27 10:35:42',
    messageCount: 8,
    duration: 327, // 秒
    topic: '软件工程',
    satisfaction: 4,
    lastMessage: 'AI解释得很清楚，谢谢！',
    status: 'completed'
  },
  {
    id: '2',
    sessionId: 'sess_002',
    userId: 'user_002',
    userName: '码农小白',
    userAvatar: '',
    questionId: 'q_002',
    questionTitle: '数据库完整性约束',
    startTime: '2024-08-27 09:15:20',
    endTime: '2024-08-27 09:22:35',
    messageCount: 12,
    duration: 435,
    topic: '数据库系统',
    satisfaction: 5,
    lastMessage: '完全理解了，非常感谢AI的耐心解答！',
    status: 'completed'
  },
  {
    id: '3',
    sessionId: 'sess_003',
    userId: 'user_003',
    userName: '架构师之路',
    userAvatar: '',
    questionId: 'q_003',
    questionTitle: 'TCP可靠传输机制',
    startTime: '2024-08-27 08:45:10',
    endTime: null,
    messageCount: 5,
    duration: null,
    topic: '计算机网络',
    satisfaction: null,
    lastMessage: '这个问题比较复杂，能再详细解释一下吗？',
    status: 'active'
  },
  {
    id: '4',
    sessionId: 'sess_004',
    userId: 'user_004',
    userName: '数据库专家',
    userAvatar: '',
    questionId: 'q_004',
    questionTitle: '排序算法复杂度',
    startTime: '2024-08-26 16:20:30',
    endTime: '2024-08-26 16:28:45',
    messageCount: 15,
    duration: 495,
    topic: '数据结构与算法',
    satisfaction: 3,
    lastMessage: '基本明白了，但还需要多练习',
    status: 'completed'
  },
  {
    id: '5',
    sessionId: 'sess_005',
    userId: 'user_005',
    userName: '考试焦虑患者',
    userAvatar: '',
    questionId: null,
    questionTitle: null,
    startTime: '2024-08-26 14:10:15',
    endTime: '2024-08-26 14:12:30',
    messageCount: 3,
    duration: 135,
    topic: '学习方法咨询',
    satisfaction: 2,
    lastMessage: '我觉得有点难...',
    status: 'abandoned'
  }
]

// 模拟详细消息数据
const mockMessages = [
  {
    id: 'm_001',
    sessionId: 'sess_001',
    type: 'user',
    content: '这道UML类图的题目我不太理解，什么是"has-a"关系？',
    timestamp: '2024-08-27 10:30:15'
  },
  {
    id: 'm_002',
    sessionId: 'sess_001',
    type: 'assistant',
    content: 'UML类图中的"has-a"关系指的是组合(Composition)或聚合(Aggregation)关系。这表示一个类包含另一个类的实例作为其组成部分。\n\n具体来说：\n1. **聚合关系**：表示"has-a"的弱关系，部分可以独立于整体存在\n2. **组合关系**：表示"has-a"的强关系，部分不能脱离整体独立存在\n\n比如：汽车"has-a"引擎，这就是组合关系，因为引擎不能脱离汽车独立存在。',
    timestamp: '2024-08-27 10:31:20'
  },
  {
    id: 'm_003',
    sessionId: 'sess_001',
    type: 'user',
    content: '那聚合和组合在图形表示上有什么区别吗？',
    timestamp: '2024-08-27 10:32:15'
  },
  {
    id: 'm_004',
    sessionId: 'sess_001',
    type: 'assistant',
    content: '是的，在UML类图中，聚合和组合有不同的图形表示：\n\n**聚合关系**：\n- 用空心菱形 ◇ 表示\n- 菱形指向整体类\n- 例如：班级 ◇——— 学生\n\n**组合关系**：\n- 用实心菱形 ◆ 表示\n- 菱形同样指向整体类\n- 例如：房子 ◆——— 房间\n\n记忆技巧：实心菱形表示更强的"拥有"关系，就像实心更"结实"一样。',
    timestamp: '2024-08-27 10:33:45'
  }
]

export default function ConversationsPage() {
  const [conversations, setConversations] = useState(mockConversations)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedSession, setSelectedSession] = useState<string | null>(null)

  // 获取唯一的主题列表
  const topics = Array.from(new Set(conversations.map(c => c.topic)))

  // 过滤对话
  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (conv.questionTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
    const matchesTopic = !selectedTopic || conv.topic === selectedTopic
    const matchesStatus = !statusFilter || conv.status === statusFilter
    
    return matchesSearch && matchesTopic && matchesStatus
  })

  const totalConversations = conversations.length
  const activeConversations = conversations.filter(c => c.status === 'active').length
  const completedConversations = conversations.filter(c => c.status === 'completed').length
  const avgSatisfaction = conversations
    .filter(c => c.satisfaction !== null)
    .reduce((acc, c) => acc + c.satisfaction!, 0) / 
    conversations.filter(c => c.satisfaction !== null).length

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return '进行中'
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">进行中</Badge>
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800">已完成</Badge>
      case 'abandoned':
        return <Badge className="bg-gray-100 text-gray-800">已放弃</Badge>
      default:
        return <Badge variant="outline">未知</Badge>
    }
  }

  const getSatisfactionStars = (rating: number | null) => {
    if (!rating) return '未评分'
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">对话记录管理</h1>
        <p className="text-muted-foreground">
          查看和管理用户与AI助手的对话记录，分析对话质量和用户满意度
        </p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">对话总数</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalConversations}</div>
            <p className="text-xs text-muted-foreground">
              活跃: {activeConversations} | 完成: {completedConversations}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均满意度</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgSatisfaction.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              {getSatisfactionStars(Math.round(avgSatisfaction))}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">消息总数</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {conversations.reduce((acc, c) => acc + c.messageCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              平均每对话: {Math.round(conversations.reduce((acc, c) => acc + c.messageCount, 0) / conversations.length)}条
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均时长</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatDuration(
                Math.round(
                  conversations
                    .filter(c => c.duration)
                    .reduce((acc, c) => acc + c.duration!, 0) / 
                  conversations.filter(c => c.duration).length
                )
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              每次对话平均时长
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 筛选和搜索 */}
      <Card>
        <CardHeader>
          <CardTitle>筛选和搜索</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索用户名或题目标题..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="筛选主题" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">全部主题</SelectItem>
                {topics.map(topic => (
                  <SelectItem key={topic} value={topic}>
                    {topic}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">全部</SelectItem>
                <SelectItem value="active">进行中</SelectItem>
                <SelectItem value="completed">已完成</SelectItem>
                <SelectItem value="abandoned">已放弃</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 对话列表 */}
      <Card>
        <CardHeader>
          <CardTitle>对话记录 ({filteredConversations.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>用户信息</TableHead>
                <TableHead>相关题目</TableHead>
                <TableHead>主题</TableHead>
                <TableHead>消息数</TableHead>
                <TableHead>时长</TableHead>
                <TableHead>满意度</TableHead>
                <TableHead>开始时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredConversations.map((conversation) => (
                <TableRow key={conversation.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={conversation.userAvatar} />
                        <AvatarFallback>
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{conversation.userName}</div>
                        <div className="text-sm text-gray-500">
                          {conversation.sessionId}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {conversation.questionTitle ? (
                      <div>
                        <div className="font-medium text-sm">
                          {conversation.questionTitle}
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-500 text-sm">通用咨询</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{conversation.topic}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      <span>{conversation.messageCount}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{formatDuration(conversation.duration)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {conversation.satisfaction ? (
                        <>
                          <div>{getSatisfactionStars(conversation.satisfaction)}</div>
                          <div className="text-gray-500">({conversation.satisfaction}/5)</div>
                        </>
                      ) : (
                        <span className="text-gray-500">未评分</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {new Date(conversation.startTime).toLocaleDateString()}
                      <div className="text-xs text-gray-500">
                        {new Date(conversation.startTime).toLocaleTimeString().slice(0, 5)}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(conversation.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedSession(conversation.sessionId)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
                          <DialogHeader>
                            <DialogTitle>对话详情 - {conversation.sessionId}</DialogTitle>
                            <DialogDescription>
                              用户: {conversation.userName} | 
                              主题: {conversation.topic} | 
                              时间: {conversation.startTime}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex-1 overflow-y-auto space-y-4 p-4">
                            {mockMessages
                              .filter(m => m.sessionId === conversation.sessionId)
                              .map((message) => (
                                <div 
                                  key={message.id}
                                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                  <div className={`max-w-[70%] rounded-lg p-3 ${
                                    message.type === 'user' 
                                      ? 'bg-blue-500 text-white' 
                                      : 'bg-gray-100 text-gray-900'
                                  }`}>
                                    <div className="flex items-center gap-2 mb-2">
                                      {message.type === 'user' ? (
                                        <User className="h-4 w-4" />
                                      ) : (
                                        <Bot className="h-4 w-4" />
                                      )}
                                      <span className="text-sm font-medium">
                                        {message.type === 'user' ? '用户' : 'AI助手'}
                                      </span>
                                      <span className="text-xs opacity-70">
                                        {new Date(message.timestamp).toLocaleTimeString()}
                                      </span>
                                    </div>
                                    <div className="whitespace-pre-wrap text-sm">
                                      {message.content}
                                    </div>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}