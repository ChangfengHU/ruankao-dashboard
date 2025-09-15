'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, 
  Users, 
  MessageSquare, 
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">仪表板</h1>
        <p className="text-muted-foreground">
          软考助手管理后台系统概览
        </p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">题目总数</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+20</span> 本月新增
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">用户总数</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,562</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> 较上月增长
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今日活跃用户</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,341</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> 较昨日增长
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI对话次数</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15,672</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+24%</span> 本周增长
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 详细信息卡片 */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* 最近活动 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              最近活动
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">新增100道数据结构题目</p>
                <p className="text-sm text-muted-foreground">2小时前</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <Users className="h-4 w-4 text-blue-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">新用户注册激增</p>
                <p className="text-sm text-muted-foreground">4小时前</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <Target className="h-4 w-4 text-purple-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">AI推荐算法更新完成</p>
                <p className="text-sm text-muted-foreground">6小时前</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <AlertCircle className="h-4 w-4 text-orange-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">系统维护通知</p>
                <p className="text-sm text-muted-foreground">8小时前</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 系统状态 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              系统状态
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">服务器状态</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                正常运行
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">数据库连接</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                稳定
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">AI服务</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                在线
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">推荐引擎</span>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                优化中
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">缓存服务</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                正常
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 快速操作 */}
      <Card>
        <CardHeader>
          <CardTitle>快速操作</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <button className="flex flex-col items-center justify-center p-6 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
              <BookOpen className="h-8 w-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium">添加新题目</span>
            </button>
            
            <button className="flex flex-col items-center justify-center p-6 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
              <Users className="h-8 w-8 text-green-600 mb-2" />
              <span className="text-sm font-medium">用户管理</span>
            </button>
            
            <button className="flex flex-col items-center justify-center p-6 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
              <Target className="h-8 w-8 text-purple-600 mb-2" />
              <span className="text-sm font-medium">推荐配置</span>
            </button>
            
            <button className="flex flex-col items-center justify-center p-6 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
              <TrendingUp className="h-8 w-8 text-orange-600 mb-2" />
              <span className="text-sm font-medium">数据报表</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}