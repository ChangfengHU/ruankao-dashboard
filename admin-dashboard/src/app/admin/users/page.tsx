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
import { Search, Filter, Eye, MessageSquare, TrendingUp, UserCheck, Clock } from 'lucide-react'

// 模拟用户数据
const mockUsers = [
  {
    id: '1',
    openid: 'oGh1x5M9X2nY3kL8',
    nickname: '学习小达人',
    avatarUrl: '',
    level: 15,
    experience: 12580,
    targetExam: '软件设计师',
    registrationDate: '2024-01-10',
    lastLoginAt: '2024-08-27 10:30',
    questionsAnswered: 1250,
    correctRate: 0.72,
    studyDays: 45,
    streakDays: 12,
    isActive: true,
    aiConversations: 85
  },
  {
    id: '2',
    openid: 'oGh1x5N8W3mZ4jK9',
    nickname: '码农小白',
    avatarUrl: '',
    level: 8,
    experience: 4200,
    targetExam: '程序员',
    registrationDate: '2024-02-15',
    lastLoginAt: '2024-08-26 18:45',
    questionsAnswered: 680,
    correctRate: 0.65,
    studyDays: 28,
    streakDays: 3,
    isActive: true,
    aiConversations: 42
  },
  {
    id: '3',
    openid: 'oGh1x5O7V2lY5iJ0',
    nickname: '架构师之路',
    avatarUrl: '',
    level: 25,
    experience: 28900,
    targetExam: '系统架构设计师',
    registrationDate: '2023-12-05',
    lastLoginAt: '2024-08-27 09:15',
    questionsAnswered: 2840,
    correctRate: 0.81,
    studyDays: 89,
    streakDays: 25,
    isActive: true,
    aiConversations: 156
  },
  {
    id: '4',
    openid: 'oGh1x5P6U1kX6hI1',
    nickname: '数据库专家',
    avatarUrl: '',
    level: 18,
    experience: 16750,
    targetExam: '数据库系统工程师',
    registrationDate: '2024-01-28',
    lastLoginAt: '2024-08-25 14:20',
    questionsAnswered: 1580,
    correctRate: 0.78,
    studyDays: 52,
    streakDays: 5,
    isActive: true,
    aiConversations: 93
  },
  {
    id: '5',
    openid: 'oGh1x5Q5T0jW7gH2',
    nickname: '考试焦虑患者',
    avatarUrl: '',
    level: 5,
    experience: 1890,
    targetExam: '软件设计师',
    registrationDate: '2024-03-10',
    lastLoginAt: '2024-08-20 16:30',
    questionsAnswered: 320,
    correctRate: 0.58,
    studyDays: 15,
    streakDays: 0,
    isActive: false,
    aiConversations: 28
  }
]

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedExam, setSelectedExam] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  // 获取唯一的考试类型列表
  const examTypes = Array.from(new Set(users.map(u => u.targetExam)))

  // 过滤用户
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.nickname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.targetExam.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesExam = !selectedExam || user.targetExam === selectedExam
    const matchesStatus = !statusFilter || 
                         (statusFilter === 'active' && user.isActive) ||
                         (statusFilter === 'inactive' && !user.isActive)
    
    return matchesSearch && matchesExam && matchesStatus
  })

  const totalUsers = users.length
  const activeUsers = users.filter(u => u.isActive).length
  const avgCorrectRate = Math.round(users.reduce((acc, u) => acc + u.correctRate, 0) / users.length * 100)
  const totalQuestions = users.reduce((acc, u) => acc + u.questionsAnswered, 0)

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">用户管理</h1>
        <p className="text-muted-foreground">
          查看和管理软考助手用户信息、学习数据和行为分析
        </p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">用户总数</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              活跃用户: {activeUsers}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均正确率</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgCorrectRate}%</div>
            <p className="text-xs text-muted-foreground">
              全体用户平均水平
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">累计答题数</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalQuestions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              平均每人: {Math.round(totalQuestions / totalUsers)}题
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI对话总数</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.reduce((acc, u) => acc + u.aiConversations, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              活跃AI交互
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
                  placeholder="搜索用户昵称或目标考试..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={selectedExam} onValueChange={setSelectedExam}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="筛选考试类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">全部考试</SelectItem>
                {examTypes.map(exam => (
                  <SelectItem key={exam} value={exam}>
                    {exam}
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
                <SelectItem value="active">活跃</SelectItem>
                <SelectItem value="inactive">不活跃</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 用户列表 */}
      <Card>
        <CardHeader>
          <CardTitle>用户列表 ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>用户信息</TableHead>
                <TableHead>等级/经验</TableHead>
                <TableHead>目标考试</TableHead>
                <TableHead>学习数据</TableHead>
                <TableHead>正确率</TableHead>
                <TableHead>连续学习</TableHead>
                <TableHead>AI对话</TableHead>
                <TableHead>最后登录</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatarUrl} />
                        <AvatarFallback>
                          {user.nickname.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{user.nickname}</div>
                        <div className="text-sm text-gray-500">
                          注册: {user.registrationDate}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">Lv.{user.level}</div>
                      <div className="text-sm text-gray-500">
                        {user.experience.toLocaleString()} XP
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.targetExam}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.questionsAnswered}题</div>
                      <div className="text-sm text-gray-500">
                        学习{user.studyDays}天
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        user.correctRate >= 0.8 ? 'bg-green-500' :
                        user.correctRate >= 0.7 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <span className="font-medium">
                        {Math.round(user.correctRate * 100)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.streakDays}天</div>
                      <div className="text-sm text-gray-500">连续打卡</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-center">
                      <MessageSquare className="h-4 w-4 inline mr-1" />
                      <span>{user.aiConversations}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {new Date(user.lastLoginAt).toLocaleDateString()}
                      <div className="text-xs text-gray-500">
                        {new Date(user.lastLoginAt).toLocaleTimeString().slice(0, 5)}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.isActive ? "default" : "secondary"}>
                      {user.isActive ? '活跃' : '不活跃'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4" />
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