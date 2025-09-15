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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  Settings, 
  Database, 
  Shield, 
  Bell, 
  Palette,
  Monitor,
  Key,
  Users,
  Mail,
  Globe,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'

// 系统配置数据
const systemConfig = {
  general: {
    siteName: '软考助手',
    siteDescription: '智能软件水平考试学习平台',
    adminEmail: 'admin@ruankao.com',
    supportEmail: 'support@ruankao.com',
    maxUserSessions: 5,
    sessionTimeout: 3600,
    maintenanceMode: false
  },
  ai: {
    provider: 'openai',
    model: 'gpt-4',
    maxTokens: 4000,
    temperature: 0.7,
    maxConversationsPerUser: 50,
    responseTimeout: 30,
    enableAnalytics: true
  },
  database: {
    maxConnections: 100,
    connectionTimeout: 30,
    queryTimeout: 60,
    backupEnabled: true,
    backupSchedule: 'daily',
    retentionPeriod: 30
  },
  security: {
    passwordMinLength: 8,
    passwordRequireSpecial: true,
    maxLoginAttempts: 5,
    lockoutDuration: 900,
    twoFactorRequired: false,
    sessionSecure: true
  }
}

// 管理员列表
const adminUsers = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@ruankao.com',
    role: 'super_admin',
    permissions: ['all'],
    lastLogin: '2024-08-27 10:30',
    status: 'active'
  },
  {
    id: '2',
    username: 'manager',
    email: 'manager@ruankao.com',
    role: 'manager',
    permissions: ['users', 'questions', 'conversations'],
    lastLogin: '2024-08-27 09:15',
    status: 'active'
  },
  {
    id: '3',
    username: 'analyst',
    email: 'analyst@ruankao.com',
    role: 'analyst',
    permissions: ['analytics', 'reports'],
    lastLogin: '2024-08-26 16:45',
    status: 'active'
  }
]

// 系统状态监控
const systemStatus = {
  database: { status: 'healthy', responseTime: 45, uptime: '99.98%' },
  api: { status: 'healthy', responseTime: 120, uptime: '99.95%' },
  ai: { status: 'healthy', responseTime: 1200, uptime: '99.90%' },
  cache: { status: 'warning', responseTime: 15, uptime: '98.50%' },
  storage: { status: 'healthy', usage: '65%', available: '2.5TB' }
}

export default function SettingsPage() {
  const [config, setConfig] = useState(systemConfig)
  const [activeTab, setActiveTab] = useState('general')

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy':
        return <Badge className="bg-green-100 text-green-800">正常</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800">警告</Badge>
      case 'error':
        return <Badge className="bg-red-100 text-red-800">异常</Badge>
      default:
        return <Badge variant="outline">未知</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'super_admin':
        return <Badge className="bg-red-100 text-red-800">超级管理员</Badge>
      case 'manager':
        return <Badge className="bg-blue-100 text-blue-800">管理员</Badge>
      case 'analyst':
        return <Badge className="bg-purple-100 text-purple-800">分析师</Badge>
      default:
        return <Badge variant="outline">未知角色</Badge>
    }
  }

  const handleConfigChange = (section: string, key: string, value: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  const handleSaveConfig = () => {
    // 保存配置的逻辑
    console.log('保存配置:', config)
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">系统设置</h1>
          <p className="text-muted-foreground">
            管理系统配置、用户权限和监控系统状态
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            重置配置
          </Button>
          <Button size="sm" onClick={handleSaveConfig}>
            <Save className="h-4 w-4 mr-2" />
            保存配置
          </Button>
        </div>
      </div>

      {/* 系统状态总览 */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">数据库</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {getStatusBadge(systemStatus.database.status)}
              <div className="text-xs text-gray-500">
                响应时间: {systemStatus.database.responseTime}ms
              </div>
              <div className="text-xs text-gray-500">
                可用性: {systemStatus.database.uptime}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API服务</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {getStatusBadge(systemStatus.api.status)}
              <div className="text-xs text-gray-500">
                响应时间: {systemStatus.api.responseTime}ms
              </div>
              <div className="text-xs text-gray-500">
                可用性: {systemStatus.api.uptime}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI服务</CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {getStatusBadge(systemStatus.ai.status)}
              <div className="text-xs text-gray-500">
                响应时间: {systemStatus.ai.responseTime}ms
              </div>
              <div className="text-xs text-gray-500">
                可用性: {systemStatus.ai.uptime}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">缓存</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {getStatusBadge(systemStatus.cache.status)}
              <div className="text-xs text-gray-500">
                响应时间: {systemStatus.cache.responseTime}ms
              </div>
              <div className="text-xs text-gray-500">
                可用性: {systemStatus.cache.uptime}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">存储</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {getStatusBadge(systemStatus.storage.status)}
              <div className="text-xs text-gray-500">
                使用率: {systemStatus.storage.usage}
              </div>
              <div className="text-xs text-gray-500">
                可用: {systemStatus.storage.available}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 配置选项卡 */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">基本设置</TabsTrigger>
          <TabsTrigger value="ai">AI配置</TabsTrigger>
          <TabsTrigger value="database">数据库</TabsTrigger>
          <TabsTrigger value="security">安全设置</TabsTrigger>
          <TabsTrigger value="admins">管理员</TabsTrigger>
          <TabsTrigger value="monitoring">监控告警</TabsTrigger>
        </TabsList>

        {/* 基本设置 */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                系统基本设置
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="siteName">网站名称</Label>
                  <Input
                    id="siteName"
                    value={config.general.siteName}
                    onChange={(e) => handleConfigChange('general', 'siteName', e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="adminEmail">管理员邮箱</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    value={config.general.adminEmail}
                    onChange={(e) => handleConfigChange('general', 'adminEmail', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="siteDescription">网站描述</Label>
                <Input
                  id="siteDescription"
                  value={config.general.siteDescription}
                  onChange={(e) => handleConfigChange('general', 'siteDescription', e.target.value)}
                />
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="maxUserSessions">用户最大会话数</Label>
                  <Input
                    id="maxUserSessions"
                    type="number"
                    value={config.general.maxUserSessions}
                    onChange={(e) => handleConfigChange('general', 'maxUserSessions', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">会话超时时间(秒)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={config.general.sessionTimeout}
                    onChange={(e) => handleConfigChange('general', 'sessionTimeout', parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="maintenanceMode"
                  checked={config.general.maintenanceMode}
                  onChange={(e) => handleConfigChange('general', 'maintenanceMode', e.target.checked)}
                />
                <Label htmlFor="maintenanceMode">维护模式</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI配置 */}
        <TabsContent value="ai" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                AI服务配置
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="aiProvider">AI服务商</Label>
                  <Select 
                    value={config.ai.provider}
                    onValueChange={(value) => handleConfigChange('ai', 'provider', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="openai">OpenAI</SelectItem>
                      <SelectItem value="claude">Claude</SelectItem>
                      <SelectItem value="azure">Azure OpenAI</SelectItem>
                      <SelectItem value="local">本地模型</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="aiModel">AI模型</Label>
                  <Select 
                    value={config.ai.model}
                    onValueChange={(value) => handleConfigChange('ai', 'model', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                      <SelectItem value="claude-3">Claude 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="maxTokens">最大Token数</Label>
                  <Input
                    id="maxTokens"
                    type="number"
                    value={config.ai.maxTokens}
                    onChange={(e) => handleConfigChange('ai', 'maxTokens', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="temperature">温度参数</Label>
                  <Input
                    id="temperature"
                    type="number"
                    step="0.1"
                    min="0"
                    max="2"
                    value={config.ai.temperature}
                    onChange={(e) => handleConfigChange('ai', 'temperature', parseFloat(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="responseTimeout">响应超时(秒)</Label>
                  <Input
                    id="responseTimeout"
                    type="number"
                    value={config.ai.responseTimeout}
                    onChange={(e) => handleConfigChange('ai', 'responseTimeout', parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="maxConversations">单用户最大对话数</Label>
                <Input
                  id="maxConversations"
                  type="number"
                  value={config.ai.maxConversationsPerUser}
                  onChange={(e) => handleConfigChange('ai', 'maxConversationsPerUser', parseInt(e.target.value))}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="enableAnalytics"
                  checked={config.ai.enableAnalytics}
                  onChange={(e) => handleConfigChange('ai', 'enableAnalytics', e.target.checked)}
                />
                <Label htmlFor="enableAnalytics">启用AI对话分析</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 数据库配置 */}
        <TabsContent value="database" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                数据库配置
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="maxConnections">最大连接数</Label>
                  <Input
                    id="maxConnections"
                    type="number"
                    value={config.database.maxConnections}
                    onChange={(e) => handleConfigChange('database', 'maxConnections', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="connectionTimeout">连接超时(秒)</Label>
                  <Input
                    id="connectionTimeout"
                    type="number"
                    value={config.database.connectionTimeout}
                    onChange={(e) => handleConfigChange('database', 'connectionTimeout', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="queryTimeout">查询超时(秒)</Label>
                  <Input
                    id="queryTimeout"
                    type="number"
                    value={config.database.queryTimeout}
                    onChange={(e) => handleConfigChange('database', 'queryTimeout', parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="backupEnabled"
                    checked={config.database.backupEnabled}
                    onChange={(e) => handleConfigChange('database', 'backupEnabled', e.target.checked)}
                  />
                  <Label htmlFor="backupEnabled">启用自动备份</Label>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="backupSchedule">备份计划</Label>
                    <Select 
                      value={config.database.backupSchedule}
                      onValueChange={(value) => handleConfigChange('database', 'backupSchedule', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">每小时</SelectItem>
                        <SelectItem value="daily">每日</SelectItem>
                        <SelectItem value="weekly">每周</SelectItem>
                        <SelectItem value="monthly">每月</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="retentionPeriod">保留期限(天)</Label>
                    <Input
                      id="retentionPeriod"
                      type="number"
                      value={config.database.retentionPeriod}
                      onChange={(e) => handleConfigChange('database', 'retentionPeriod', parseInt(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 安全设置 */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                安全配置
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="passwordMinLength">密码最小长度</Label>
                  <Input
                    id="passwordMinLength"
                    type="number"
                    value={config.security.passwordMinLength}
                    onChange={(e) => handleConfigChange('security', 'passwordMinLength', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">最大登录尝试次数</Label>
                  <Input
                    id="maxLoginAttempts"
                    type="number"
                    value={config.security.maxLoginAttempts}
                    onChange={(e) => handleConfigChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lockoutDuration">锁定时间(秒)</Label>
                <Input
                  id="lockoutDuration"
                  type="number"
                  value={config.security.lockoutDuration}
                  onChange={(e) => handleConfigChange('security', 'lockoutDuration', parseInt(e.target.value))}
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="passwordRequireSpecial"
                    checked={config.security.passwordRequireSpecial}
                    onChange={(e) => handleConfigChange('security', 'passwordRequireSpecial', e.target.checked)}
                  />
                  <Label htmlFor="passwordRequireSpecial">密码需要特殊字符</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="twoFactorRequired"
                    checked={config.security.twoFactorRequired}
                    onChange={(e) => handleConfigChange('security', 'twoFactorRequired', e.target.checked)}
                  />
                  <Label htmlFor="twoFactorRequired">强制二步验证</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="sessionSecure"
                    checked={config.security.sessionSecure}
                    onChange={(e) => handleConfigChange('security', 'sessionSecure', e.target.checked)}
                  />
                  <Label htmlFor="sessionSecure">安全会话(HTTPS)</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 管理员管理 */}
        <TabsContent value="admins" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  管理员账户
                </CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm">添加管理员</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>添加管理员</DialogTitle>
                      <DialogDescription>
                        创建新的管理员账户
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right">用户名</Label>
                        <Input id="username" className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">邮箱</Label>
                        <Input id="email" type="email" className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right">角色</Label>
                        <Select>
                          <SelectTrigger className="col-span-3">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="manager">管理员</SelectItem>
                            <SelectItem value="analyst">分析师</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Button>创建</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {adminUsers.map((admin) => (
                  <div key={admin.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{admin.username}</span>
                        {getRoleBadge(admin.role)}
                        <Badge variant={admin.status === 'active' ? 'default' : 'secondary'}>
                          {admin.status === 'active' ? '活跃' : '停用'}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-500">
                        {admin.email} • 最后登录: {admin.lastLogin}
                      </div>
                      <div className="text-xs text-gray-400">
                        权限: {admin.permissions.join(', ')}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Key className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 监控告警 */}
        <TabsContent value="monitoring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                监控告警设置
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-medium">CPU使用率告警</div>
                    <div className="text-sm text-gray-500">当CPU使用率超过阈值时发送告警</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input className="w-20" defaultValue="80" />
                    <span className="text-sm text-gray-500">%</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-medium">内存使用率告警</div>
                    <div className="text-sm text-gray-500">当内存使用率超过阈值时发送告警</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input className="w-20" defaultValue="85" />
                    <span className="text-sm text-gray-500">%</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-medium">数据库连接数告警</div>
                    <div className="text-sm text-gray-500">当活跃连接数超过阈值时发送告警</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input className="w-20" defaultValue="90" />
                    <span className="text-sm text-gray-500">个</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-medium">API响应时间告警</div>
                    <div className="text-sm text-gray-500">当API响应时间超过阈值时发送告警</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input className="w-20" defaultValue="2000" />
                    <span className="text-sm text-gray-500">ms</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-medium">告警通知方式</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="emailAlert" defaultChecked />
                    <Label htmlFor="emailAlert">邮件通知</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="smsAlert" />
                    <Label htmlFor="smsAlert">短信通知</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="webhookAlert" />
                    <Label htmlFor="webhookAlert">Webhook通知</Label>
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