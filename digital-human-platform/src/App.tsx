import { useState } from 'react'
import './App.css'
import { Send, Upload, FileText, Play, Pause, CheckCircle, Clock, AlertCircle, User, ChevronDown, Settings, Bot, BarChart3, Palette, Terminal, FileCode, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface Message {
  id: number
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  progress?: number
}

interface Employee {
  id: string
  name: string
  role: string
  icon: React.ReactNode
  status: 'online' | 'busy' | 'offline'
}

interface Task {
  id: number
  name: string
  status: 'running' | 'completed' | 'pending' | 'error'
  progress: number
}

interface LogEntry {
  id: number
  timestamp: Date
  type: 'info' | 'success' | 'error' | 'warning'
  message: string
}

interface ApiCall {
  id: number
  endpoint: string
  method: string
  status: number
  timestamp: Date
}

function App() {
  const [selectedEmployee, setSelectedEmployee] = useState('devin')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '你好！我是 Devin，你的 AI 软件工程师。我可以帮你编写代码、调试问题、部署应用等。请告诉我你需要什么帮助？',
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [runMode, setRunMode] = useState<'auto' | 'manual'>('auto')
  const [currentModel] = useState('GPT-4')

  const employees: Employee[] = [
    { id: 'devin', name: 'Devin', role: 'AI 软件工程师', icon: <Bot className="w-5 h-5" />, status: 'online' },
    { id: 'analyst', name: 'Analyst', role: '数据分析师', icon: <BarChart3 className="w-5 h-5" />, status: 'online' },
    { id: 'designer', name: 'Designer', role: 'UI/UX 设计师', icon: <Palette className="w-5 h-5" />, status: 'offline' }
  ]

  const [currentTasks] = useState<Task[]>([
    { id: 1, name: '分析代码库结构', status: 'completed', progress: 100 },
    { id: 2, name: '生成 API 文档', status: 'running', progress: 65 },
    { id: 3, name: '优化数据库查询', status: 'pending', progress: 0 }
  ])

  const [logs] = useState<LogEntry[]>([
    { id: 1, timestamp: new Date(), type: 'info', message: '开始执行任务...' },
    { id: 2, timestamp: new Date(), type: 'success', message: '成功连接到数据库' },
    { id: 3, timestamp: new Date(), type: 'warning', message: '检测到潜在的性能问题' },
    { id: 4, timestamp: new Date(), type: 'info', message: '正在生成文档...' }
  ])

  const [apiCalls] = useState<ApiCall[]>([
    { id: 1, endpoint: '/api/analyze', method: 'POST', status: 200, timestamp: new Date() },
    { id: 2, endpoint: '/api/generate', method: 'POST', status: 200, timestamp: new Date() },
    { id: 3, endpoint: '/api/optimize', method: 'GET', status: 202, timestamp: new Date() }
  ])

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: inputMessage,
        sender: 'user',
        timestamp: new Date()
      }
      setMessages([...messages, newMessage])
      setInputMessage('')

      setTimeout(() => {
        const aiResponse: Message = {
          id: messages.length + 2,
          text: '我已经收到你的指令。正在分析需求并开始执行任务...',
          sender: 'ai',
          timestamp: new Date(),
          progress: 0
        }
        setMessages(prev => [...prev, aiResponse])
      }, 500)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Activity className="w-4 h-4 text-blue-500 animate-pulse" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'pending':
        return <Clock className="w-4 h-4 text-gray-400" />
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-3 h-3 text-green-500" />
      case 'error':
        return <AlertCircle className="w-3 h-3 text-red-500" />
      case 'warning':
        return <AlertCircle className="w-3 h-3 text-yellow-500" />
      default:
        return <Terminal className="w-3 h-3 text-blue-500" />
    }
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-white">数字员工平台</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">模型:</span>
            <Button variant="outline" size="sm" className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700">
              {currentModel}
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">运行模式:</span>
            <div className="flex bg-slate-800 rounded-lg p-1">
              <Button
                size="sm"
                variant={runMode === 'auto' ? 'default' : 'ghost'}
                onClick={() => setRunMode('auto')}
                className={runMode === 'auto' ? 'bg-purple-600 hover:bg-purple-700' : 'text-gray-400 hover:text-white hover:bg-slate-700'}
              >
                <Play className="w-3 h-3 mr-1" />
                自动
              </Button>
              <Button
                size="sm"
                variant={runMode === 'manual' ? 'default' : 'ghost'}
                onClick={() => setRunMode('manual')}
                className={runMode === 'manual' ? 'bg-purple-600 hover:bg-purple-700' : 'text-gray-400 hover:text-white hover:bg-slate-700'}
              >
                <Pause className="w-3 h-3 mr-1" />
                手动
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-purple-600">
                <User className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Digital Employees */}
        <div className="w-64 border-r border-slate-800 bg-slate-900 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-sm font-semibold text-gray-400 mb-3">数字员工列表</h2>
            <div className="space-y-2">
              {employees.map((employee) => (
                <button
                  key={employee.id}
                  onClick={() => setSelectedEmployee(employee.id)}
                  className={`w-full p-3 rounded-lg flex items-center gap-3 transition-colors ${
                    selectedEmployee === employee.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  <div className={`${selectedEmployee === employee.id ? 'text-white' : 'text-purple-400'}`}>
                    {employee.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm">{employee.name}</div>
                    <div className="text-xs opacity-75">{employee.role}</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    employee.status === 'online' ? 'bg-green-500' :
                    employee.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-500'
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Area - Chat + Execution Progress */}
        <div className="flex-1 flex flex-col bg-slate-950">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className={message.sender === 'user' ? 'bg-blue-600' : 'bg-purple-600'}>
                    {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </AvatarFallback>
                </Avatar>
                <div className={`flex-1 max-w-2xl ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block px-4 py-3 rounded-lg ${
                    message.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-white'
                  }`}>
                    {message.text}
                  </div>
                  {message.progress !== undefined && (
                    <div className="mt-2 inline-block w-full max-w-md">
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                        <span>执行进度</span>
                        <span>{message.progress}%</span>
                      </div>
                      <Progress value={message.progress} className="h-2" />
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Input Bar */}
          <div className="border-t border-slate-800 bg-slate-900 p-4">
            <div className="flex gap-2 mb-2">
              <Button variant="outline" size="sm" className="bg-slate-800 border-slate-700 text-gray-300 hover:bg-slate-700">
                <FileText className="w-4 h-4 mr-1" />
                命令模板
              </Button>
              <Button variant="outline" size="sm" className="bg-slate-800 border-slate-700 text-gray-300 hover:bg-slate-700">
                <Upload className="w-4 h-4 mr-1" />
                上传文件
              </Button>
            </div>
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="输入自然语言指令..."
                className="flex-1 bg-slate-800 border-slate-700 text-white placeholder:text-gray-500"
              />
              <Button onClick={handleSendMessage} className="bg-purple-600 hover:bg-purple-700">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Task Status, Logs, API Calls */}
        <div className="w-80 border-l border-slate-800 bg-slate-900 overflow-y-auto">
          <Tabs defaultValue="tasks" className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800 m-2">
              <TabsTrigger value="tasks" className="text-xs">任务</TabsTrigger>
              <TabsTrigger value="logs" className="text-xs">日志</TabsTrigger>
              <TabsTrigger value="api" className="text-xs">API</TabsTrigger>
            </TabsList>
            
            <TabsContent value="tasks" className="flex-1 overflow-y-auto p-4 space-y-3">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">当前任务状态</h3>
              {currentTasks.map((task) => (
                <Card key={task.id} className="bg-slate-800 border-slate-700">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(task.status)}
                        <span className="text-sm text-white">{task.name}</span>
                      </div>
                    </div>
                    {task.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>{task.status === 'completed' ? '已完成' : task.status === 'running' ? '进行中' : '等待中'}</span>
                          <span>{task.progress}%</span>
                        </div>
                        <Progress value={task.progress} className="h-1" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-3">执行结果文件</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-lg hover:bg-slate-700 cursor-pointer">
                    <FileCode className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-white flex-1">api_docs.md</span>
                    <span className="text-xs text-gray-500">2.3 KB</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-lg hover:bg-slate-700 cursor-pointer">
                    <FileCode className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-white flex-1">analysis.json</span>
                    <span className="text-xs text-gray-500">15.7 KB</span>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="logs" className="flex-1 overflow-y-auto p-4">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">执行日志</h3>
              <div className="space-y-2">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-2 p-2 bg-slate-800 rounded text-xs">
                    {getLogIcon(log.type)}
                    <div className="flex-1">
                      <div className="text-white">{log.message}</div>
                      <div className="text-gray-500 mt-1">
                        {log.timestamp.toLocaleTimeString('zh-CN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="api" className="flex-1 overflow-y-auto p-4">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">API 调用历史</h3>
              <div className="space-y-2">
                {apiCalls.map((call) => (
                  <Card key={call.id} className="bg-slate-800 border-slate-700">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-1">
                        <Badge variant="outline" className={`text-xs ${
                          call.status === 200 ? 'border-green-500 text-green-400' : 'border-yellow-500 text-yellow-400'
                        }`}>
                          {call.method}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-blue-500 text-blue-400">
                          {call.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-white font-mono">{call.endpoint}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {call.timestamp.toLocaleTimeString('zh-CN')}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default App
