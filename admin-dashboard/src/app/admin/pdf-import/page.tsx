'use client'

import { useState, useRef } from 'react'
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
  Upload, 
  FileText, 
  Brain, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  Download,
  Settings,
  Zap,
  Target,
  BarChart3
} from 'lucide-react'

// 模拟PDF处理数据
const pdfFiles = [
  {
    id: '1',
    fileName: '2023年上半年软件设计师上午真题及答案解析.pdf',
    uploadDate: '2024-08-27 10:30',
    fileSize: '2.5 MB',
    status: 'completed',
    ocrProgress: 100,
    extractedQuestions: 75,
    standardizedQuestions: 73,
    processingTime: '2分35秒'
  },
  {
    id: '2',
    fileName: '2023年上半年软件设计师下午真题及参考答案.pdf',
    uploadDate: '2024-08-27 09:15',
    fileSize: '3.1 MB',
    status: 'processing',
    ocrProgress: 68,
    extractedQuestions: 45,
    standardizedQuestions: 38,
    processingTime: '1分28秒'
  },
  {
    id: '3',
    fileName: '2022年11月软件设计师上午真题及答案解析.pdf',
    uploadDate: '2024-08-27 08:45',
    fileSize: '2.8 MB',
    status: 'failed',
    ocrProgress: 45,
    extractedQuestions: 0,
    standardizedQuestions: 0,
    processingTime: '0分52秒',
    errorMessage: 'PDF格式不支持，请重新上传'
  }
]

// 模拟OCR识别结果
const ocrResults = [
  {
    id: '1',
    questionNumber: 1,
    originalText: '在软件工程中，下列哪项不是敏捷开发的核心价值观？\nA. 个体和互动胜过过程和工具\nB. 可工作的软件胜过详尽的文档\nC. 客户合作胜过合同谈判\nD. 严格遵循计划胜过响应变化',
    confidence: 0.95,
    status: 'reviewed',
    standardizedData: {
      title: '敏捷开发核心价值观',
      content: '在软件工程中，下列哪项不是敏捷开发的核心价值观？',
      options: ['A. 个体和互动胜过过程和工具', 'B. 可工作的软件胜过详尽的文档', 'C. 客户合作胜过合同谈判', 'D. 严格遵循计划胜过响应变化'],
      correctAnswer: 'D',
      knowledgePoints: ['软件工程', '敏捷开发'],
      difficulty: 2
    }
  },
  {
    id: '2',
    questionNumber: 2,
    originalText: '数据库设计中，第三范式(3NF)的主要目的是？\nA. 消除数据冗余\nB. 消除传递依赖\nC. 提高查询效率\nD. 简化表结构',
    confidence: 0.89,
    status: 'pending',
    standardizedData: null
  }
]

// 模拟处理统计
const processingStats = {
  totalFiles: 15,
  completedFiles: 12,
  processingFiles: 2,
  failedFiles: 1,
  totalQuestions: 1250,
  standardizedQuestions: 1180,
  averageAccuracy: 0.94,
  processingSpeed: '45题/分钟'
}

export default function PDFImportPage() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('upload')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">已完成</Badge>
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">处理中</Badge>
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">失败</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">等待中</Badge>
      default:
        return <Badge variant="outline">未知</Badge>
    }
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.95) return <Badge className="bg-green-100 text-green-800">高置信度</Badge>
    if (confidence >= 0.85) return <Badge className="bg-blue-100 text-blue-800">中置信度</Badge>
    return <Badge className="bg-yellow-100 text-yellow-800">低置信度</Badge>
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      // 处理文件上传逻辑
      console.log('上传文件:', Array.from(files))
    }
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">PDF智能导入系统</h1>
          <p className="text-muted-foreground">
            第一阶段：PDF OCR识别、LLM数据清洗和标准化处理
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            处理设置
          </Button>
          <Button size="sm" onClick={handleFileUpload}>
            <Upload className="h-4 w-4 mr-2" />
            上传PDF
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* 处理统计概览 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">文件总数</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{processingStats.totalFiles}</div>
            <p className="text-xs text-muted-foreground">
              完成: {processingStats.completedFiles} | 处理中: {processingStats.processingFiles}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">题目提取数</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{processingStats.totalQuestions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              标准化: {processingStats.standardizedQuestions.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">识别准确率</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(processingStats.averageAccuracy * 100)}%</div>
            <p className="text-xs text-muted-foreground">
              平均置信度
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">处理速度</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{processingStats.processingSpeed}</div>
            <p className="text-xs text-muted-foreground">
              实时处理速率
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 主要内容选项卡 */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="upload">文件管理</TabsTrigger>
          <TabsTrigger value="ocr">OCR识别</TabsTrigger>
          <TabsTrigger value="standardization">数据标准化</TabsTrigger>
          <TabsTrigger value="monitoring">处理监控</TabsTrigger>
        </TabsList>

        {/* 文件管理 */}
        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                PDF文件管理
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>文件名</TableHead>
                    <TableHead>大小</TableHead>
                    <TableHead>上传时间</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>进度</TableHead>
                    <TableHead>提取题目</TableHead>
                    <TableHead>处理时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pdfFiles.map((file) => (
                    <TableRow key={file.id}>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium truncate">{file.fileName}</div>
                        </div>
                      </TableCell>
                      <TableCell>{file.fileSize}</TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-500">{file.uploadDate}</span>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(file.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${file.ocrProgress}%` }}
                            />
                          </div>
                          <span className="text-sm">{file.ocrProgress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{file.extractedQuestions}</div>
                          <div className="text-xs text-gray-500">
                            标准化: {file.standardizedQuestions}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{file.processingTime}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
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
        </TabsContent>

        {/* OCR识别结果 */}
        <TabsContent value="ocr" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                OCR识别结果
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ocrResults.map((result) => (
                  <div key={result.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">题目 {result.questionNumber}</Badge>
                        {getConfidenceBadge(result.confidence)}
                        {result.status === 'reviewed' ? (
                          <Badge className="bg-green-100 text-green-800">已审核</Badge>
                        ) : (
                          <Badge className="bg-yellow-100 text-yellow-800">待审核</Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="font-medium mb-2">OCR原始文本</h4>
                        <div className="bg-gray-50 p-3 rounded text-sm whitespace-pre-wrap">
                          {result.originalText}
                        </div>
                      </div>
                      
                      {result.standardizedData && (
                        <div>
                          <h4 className="font-medium mb-2">LLM标准化结果</h4>
                          <div className="bg-blue-50 p-3 rounded text-sm space-y-2">
                            <div><strong>标题:</strong> {result.standardizedData.title}</div>
                            <div><strong>内容:</strong> {result.standardizedData.content}</div>
                            <div><strong>正确答案:</strong> {result.standardizedData.correctAnswer}</div>
                            <div><strong>知识点:</strong> {result.standardizedData.knowledgePoints.join(', ')}</div>
                            <div><strong>难度:</strong> {result.standardizedData.difficulty}/5</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 数据标准化 */}
        <TabsContent value="standardization" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  LLM处理配置
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>LLM模型</Label>
                  <Select defaultValue="deepseek-chat">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deepseek-chat">DeepSeek Chat</SelectItem>
                      <SelectItem value="deepseek-coder">DeepSeek Coder</SelectItem>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>处理批次大小</Label>
                  <Input type="number" defaultValue="10" />
                </div>
                
                <div className="space-y-2">
                  <Label>质量阈值</Label>
                  <Input type="number" step="0.1" min="0" max="1" defaultValue="0.8" />
                </div>
                
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="autoReview" defaultChecked />
                  <Label htmlFor="autoReview">自动审核高置信度结果</Label>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  标准化规则
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">知识点自动提取</span>
                    <Badge className="bg-green-100 text-green-800">启用</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">难度智能评估</span>
                    <Badge className="bg-green-100 text-green-800">启用</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">题型自动识别</span>
                    <Badge className="bg-green-100 text-green-800">启用</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">答案解析生成</span>
                    <Badge className="bg-blue-100 text-blue-800">可选</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">重要性预评估</span>
                    <Badge className="bg-green-100 text-green-800">启用</Badge>
                  </div>
                </div>
                
                <Button className="w-full">更新配置</Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>标准化质量监控</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">94%</div>
                  <div className="text-sm text-gray-500">标准化成功率</div>
                </div>
                
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">1.2s</div>
                  <div className="text-sm text-gray-500">平均处理时间</div>
                </div>
                
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">0.91</div>
                  <div className="text-sm text-gray-500">平均置信度</div>
                </div>
                
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">6%</div>
                  <div className="text-sm text-gray-500">需人工审核</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 处理监控 */}
        <TabsContent value="monitoring" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  实时处理状态
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="font-medium">OCR识别队列</span>
                    </div>
                    <Badge>3个文件</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="font-medium">LLM标准化队列</span>
                    </div>
                    <Badge>15个题目</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="font-medium">人工审核队列</span>
                    </div>
                    <Badge>8个题目</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  错误日志
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border-l-4 border-red-500 bg-red-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-red-800">PDF解析失败</div>
                        <div className="text-sm text-red-600">文件格式不支持</div>
                      </div>
                      <span className="text-xs text-red-500">2分钟前</span>
                    </div>
                  </div>
                  
                  <div className="p-3 border-l-4 border-yellow-500 bg-yellow-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-yellow-800">LLM处理超时</div>
                        <div className="text-sm text-yellow-600">题目过于复杂，处理时间超过30秒</div>
                      </div>
                      <span className="text-xs text-yellow-500">5分钟前</span>
                    </div>
                  </div>
                  
                  <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-blue-800">低置信度识别</div>
                        <div className="text-sm text-blue-600">OCR置信度75%，建议人工审核</div>
                      </div>
                      <span className="text-xs text-blue-500">8分钟前</span>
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