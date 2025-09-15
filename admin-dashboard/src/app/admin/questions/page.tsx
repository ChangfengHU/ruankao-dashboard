'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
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
import { Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react'

// 模拟题目数据
const mockQuestions = [
  {
    id: '1',
    title: 'UML类图关系',
    content: '在UML类图中，下列哪种关系表示"has-a"关系？',
    difficulty: 3,
    subject: '软件工程',
    category: 'UML建模',
    correctAnswer: 'C',
    usageCount: 1250,
    correctRate: 0.68,
    createdAt: '2024-01-15',
    status: 'active'
  },
  {
    id: '2',
    title: '数据库完整性约束',
    content: '关系数据库中，用于保证数据完整性的约束不包括？',
    difficulty: 2,
    subject: '数据库系统',
    category: '数据库设计',
    correctAnswer: 'D',
    usageCount: 980,
    correctRate: 0.75,
    createdAt: '2024-01-14',
    status: 'active'
  },
  {
    id: '3',
    title: 'TCP可靠传输机制',
    content: 'TCP协议采用什么机制来保证可靠传输？',
    difficulty: 3,
    subject: '计算机网络',
    category: '传输层协议',
    correctAnswer: 'A',
    usageCount: 1580,
    correctRate: 0.62,
    createdAt: '2024-01-13',
    status: 'active'
  },
  {
    id: '4',
    title: '排序算法复杂度',
    content: '下列排序算法中，时间复杂度为O(n log n)且稳定的是？',
    difficulty: 3,
    subject: '数据结构与算法',
    category: '排序算法',
    correctAnswer: 'C',
    usageCount: 1420,
    correctRate: 0.71,
    createdAt: '2024-01-12',
    status: 'active'
  },
]

const difficultyLabels = {
  1: '入门',
  2: '简单',
  3: '中等',
  4: '困难',
  5: '专家'
}

const difficultyColors = {
  1: 'bg-green-100 text-green-800',
  2: 'bg-blue-100 text-blue-800',
  3: 'bg-yellow-100 text-yellow-800',
  4: 'bg-orange-100 text-orange-800',
  5: 'bg-red-100 text-red-800'
}

export default function QuestionsPage() {
  const [questions, setQuestions] = useState(mockQuestions)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')

  // 获取唯一的科目列表
  const subjects = Array.from(new Set(questions.map(q => q.subject)))

  // 过滤题目
  const filteredQuestions = questions.filter(question => {
    const matchesSearch = question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         question.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = !selectedSubject || question.subject === selectedSubject
    const matchesDifficulty = !selectedDifficulty || question.difficulty.toString() === selectedDifficulty
    
    return matchesSearch && matchesSubject && matchesDifficulty
  })

  return (
    <div className="space-y-6">
      {/* 页面标题和操作按钮 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">题库管理</h1>
          <p className="text-muted-foreground">
            管理软考题目，包括新增、编辑、删除和批量操作
          </p>
        </div>
        
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                新增题目
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新增题目</DialogTitle>
                <DialogDescription>
                  创建一个新的题目，请填写以下信息。
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="title" className="text-right">
                    题目标题
                  </label>
                  <Input
                    id="title"
                    placeholder="输入题目标题"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="subject" className="text-right">
                    科目
                  </label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择科目" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="软件工程">软件工程</SelectItem>
                      <SelectItem value="数据库系统">数据库系统</SelectItem>
                      <SelectItem value="计算机网络">计算机网络</SelectItem>
                      <SelectItem value="数据结构与算法">数据结构与算法</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="difficulty" className="text-right">
                    难度
                  </label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择难度" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">入门</SelectItem>
                      <SelectItem value="2">简单</SelectItem>
                      <SelectItem value="3">中等</SelectItem>
                      <SelectItem value="4">困难</SelectItem>
                      <SelectItem value="5">专家</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end">
                <Button>保存</Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline">
            批量导入
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">题目总数</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{questions.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均正确率</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(questions.reduce((acc, q) => acc + q.correctRate, 0) / questions.length * 100)}%
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总使用次数</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {questions.reduce((acc, q) => acc + q.usageCount, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活跃题目</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {questions.filter(q => q.status === 'active').length}
            </div>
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
                  placeholder="搜索题目标题或内容..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="筛选科目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">全部科目</SelectItem>
                {subjects.map(subject => (
                  <SelectItem key={subject} value={subject}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="难度" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">全部</SelectItem>
                <SelectItem value="1">入门</SelectItem>
                <SelectItem value="2">简单</SelectItem>
                <SelectItem value="3">中等</SelectItem>
                <SelectItem value="4">困难</SelectItem>
                <SelectItem value="5">专家</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 题目列表 */}
      <Card>
        <CardHeader>
          <CardTitle>题目列表 ({filteredQuestions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>题目标题</TableHead>
                <TableHead>科目</TableHead>
                <TableHead>类别</TableHead>
                <TableHead>难度</TableHead>
                <TableHead>正确率</TableHead>
                <TableHead>使用次数</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredQuestions.map((question) => (
                <TableRow key={question.id}>
                  <TableCell className="max-w-xs">
                    <div className="font-medium truncate">{question.title}</div>
                    <div className="text-sm text-gray-500 truncate">{question.content}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{question.subject}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-500">{question.category}</span>
                  </TableCell>
                  <TableCell>
                    <Badge className={difficultyColors[question.difficulty]}>
                      {difficultyLabels[question.difficulty]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <span className="text-sm font-medium">
                        {Math.round(question.correctRate * 100)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{question.usageCount.toLocaleString()}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-500">{question.createdAt}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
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