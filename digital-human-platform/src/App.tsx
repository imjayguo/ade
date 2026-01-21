import { useState } from 'react'
import './App.css'
import { Send, Upload, FileText, Play, Pause, CheckCircle, Clock, AlertCircle, User, ChevronDown, Settings, Bot, BarChart3, Palette, Terminal, FileCode, Activity, Sparkles } from 'lucide-react'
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
        return <Activity className="w-4 h-4 text-amber-600 animate-pulse" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-emerald-600" />
      case 'pending':
        return <Clock className="w-4 h-4 text-stone-400" />
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return null
    }
  }

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-3 h-3 text-emerald-600" />
      case 'error':
        return <AlertCircle className="w-3 h-3 text-red-600" />
      case 'warning':
        return <AlertCircle className="w-3 h-3 text-amber-600" />
      default:
        return <Terminal className="w-3 h-3 text-stone-500" />
    }
  }

  return (
    <div className="h-screen flex flex-col bg-[#faf9f7]">
      {/* Top Navigation Bar - Claude Style */}
      <header className="h-16 border-b border-stone-200 bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-stone-800 tracking-tight">数字员工平台</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-500">模型:</span>
            <Button variant="outline" size="sm" className="bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:border-stone-300 rounded-lg font-medium">
              {currentModel}
              <ChevronDown className="w-4 h-4 ml-1 text-stone-400" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-500">运行模式:</span>
            <div className="flex bg-stone-100 rounded-lg p-1">
              <Button
                size="sm"
                variant={runMode === 'auto' ? 'default' : 'ghost'}
                onClick={() => setRunMode('auto')}
                className={runMode === 'auto' 
                  ? 'bg-stone-900 hover:bg-stone-800 text-white rounded-md shadow-sm' 
                  : 'text-stone-500 hover:text-stone-700 hover:bg-stone-200 rounded-md'}
              >
                <Play className="w-3 h-3 mr-1" />
                自动
              </Button>
              <Button
                size="sm"
                variant={runMode === 'manual' ? 'default' : 'ghost'}
                onClick={() => setRunMode('manual')}
                className={runMode === 'manual' 
                  ? 'bg-stone-900 hover:bg-stone-800 text-white rounded-md shadow-sm' 
                  : 'text-stone-500 hover:text-stone-700 hover:bg-stone-200 rounded-md'}
              >
                <Pause className="w-3 h-3 mr-1" />
                手动
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-3 pl-3 border-l border-stone-200">
            <Avatar className="w-8 h-8 ring-2 ring-stone-100">
              <AvatarFallback className="bg-gradient-to-br from-stone-700 to-stone-900 text-white">
                <User className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" className="text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Digital Employees */}
        <div className="w-64 border-r border-stone-200 bg-white overflow-y-auto">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">数字员工列表</h2>
            <div className="space-y-2">
              {employees.map((employee) => (
                <button
                  key={employee.id}
                  onClick={() => setSelectedEmployee(employee.id)}
                  className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all duration-200 ${
                    selectedEmployee === employee.id
                      ? 'bg-stone-900 text-white shadow-lg shadow-stone-900/20'
                      : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border border-stone-100'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    selectedEmployee === employee.id 
                      ? 'bg-white/20' 
                      : 'bg-white shadow-sm'
                  }`}>
                    <div className={selectedEmployee === employee.id ? 'text-white' : 'text-amber-600'}>
                      {employee.icon}
                    </div>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm">{employee.name}</div>
                    <div className={`text-xs ${selectedEmployee === employee.id ? 'text-stone-300' : 'text-stone-500'}`}>
                      {employee.role}
                    </div>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ring-2 ${
                    selectedEmployee === employee.id ? 'ring-white/30' : 'ring-white'
                  } ${
                    employee.status === 'online' ? 'bg-emerald-500' :
                    employee.status === 'busy' ? 'bg-amber-500' : 'bg-stone-300'
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Area - Chat */}
        <div className="flex-1 flex flex-col bg-[#faf9f7]">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-4 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <Avatar className={`w-9 h-9 flex-shrink-0 ring-2 ${
                  message.sender === 'user' ? 'ring-stone-200' : 'ring-amber-100'
                }`}>
                  <AvatarFallback className={message.sender === 'user' 
                    ? 'bg-stone-700 text-white' 
                    : 'bg-gradient-to-br from-amber-500 to-orange-600 text-white'
                  }>
                    {message.sender === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </AvatarFallback>
                </Avatar>
                <div className={`flex-1 max-w-2xl ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block px-5 py-3.5 rounded-2xl shadow-sm ${
                    message.sender === 'user' 
                      ? 'bg-stone-900 text-white' 
                      : 'bg-white text-stone-700 border border-stone-100'
                  }`}>
                    <p className="text-[15px] leading-relaxed">{message.text}</p>
                  </div>
                  {message.progress !== undefined && (
                    <div className="mt-3 inline-block w-full max-w-md bg-white rounded-xl p-3 border border-stone-100 shadow-sm">
                      <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                        <span className="font-medium">执行进度</span>
                        <span className="font-semibold text-stone-700">{message.progress}%</span>
                      </div>
                      <Progress value={message.progress} className="h-2 bg-stone-100" />
                    </div>
                  )}
                  <p className="text-xs text-stone-400 mt-2 font-medium">
                    {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Input Bar */}
          <div className="border-t border-stone-200 bg-white p-4 shadow-lg shadow-stone-900/5">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-2 mb-3">
                <Button variant="outline" size="sm" className="bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 hover:border-stone-300 rounded-lg">
                  <FileText className="w-4 h-4 mr-1.5" />
                  命令模板
                </Button>
                <Button variant="outline" size="sm" className="bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 hover:border-stone-300 rounded-lg">
                  <Upload className="w-4 h-4 mr-1.5" />
                  上传文件
                </Button>
              </div>
              <div className="flex gap-3">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入自然语言指令..."
                  className="flex-1 bg-stone-50 border-stone-200 text-stone-800 placeholder:text-stone-400 rounded-xl h-12 px-4 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
                <Button 
                  onClick={handleSendMessage} 
                  className="bg-stone-900 hover:bg-stone-800 text-white rounded-xl h-12 px-5 shadow-lg shadow-stone-900/20 transition-all hover:shadow-xl hover:shadow-stone-900/30"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Task Status, Logs, API Calls */}
        <div className="w-80 border-l border-stone-200 bg-white overflow-y-auto">
          <Tabs defaultValue="tasks" className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 bg-stone-100 m-3 rounded-lg p-1">
              <TabsTrigger value="tasks" className="text-xs font-medium rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">任务</TabsTrigger>
              <TabsTrigger value="logs" className="text-xs font-medium rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">日志</TabsTrigger>
              <TabsTrigger value="api" className="text-xs font-medium rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">API</TabsTrigger>
            </TabsList>
            
            <TabsContent value="tasks" className="flex-1 overflow-y-auto p-4 space-y-3">
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">当前任务状态</h3>
              {currentTasks.map((task) => (
                <Card key={task.id} className="bg-stone-50 border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        {getStatusIcon(task.status)}
                        <span className="text-sm font-medium text-stone-700">{task.name}</span>
                      </div>
                    </div>
                    {task.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-xs mb-2">
                          <span className="text-stone-500">
                            {task.status === 'completed' ? '已完成' : task.status === 'running' ? '进行中' : '等待中'}
                          </span>
                          <span className="font-semibold text-stone-700">{task.progress}%</span>
                        </div>
                        <Progress value={task.progress} className="h-1.5 bg-stone-200" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              
              <div className="mt-6">
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">执行结果文件</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl hover:bg-stone-100 cursor-pointer transition-colors border border-stone-100">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <FileCode className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-stone-700 flex-1">api_docs.md</span>
                    <span className="text-xs text-stone-400 font-medium">2.3 KB</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl hover:bg-stone-100 cursor-pointer transition-colors border border-stone-100">
                    <div className="p-2 bg-emerald-50 rounded-lg">
                      <FileCode className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-sm font-medium text-stone-700 flex-1">analysis.json</span>
                    <span className="text-xs text-stone-400 font-medium">15.7 KB</span>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="logs" className="flex-1 overflow-y-auto p-4">
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">执行日志</h3>
              <div className="space-y-2">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 p-3 bg-stone-50 rounded-xl text-xs border border-stone-100">
                    <div className="mt-0.5">{getLogIcon(log.type)}</div>
                    <div className="flex-1">
                      <div className="text-stone-700 font-medium">{log.message}</div>
                      <div className="text-stone-400 mt-1">
                        {log.timestamp.toLocaleTimeString('zh-CN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="api" className="flex-1 overflow-y-auto p-4">
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">API 调用历史</h3>
              <div className="space-y-2">
                {apiCalls.map((call) => (
                  <Card key={call.id} className="bg-stone-50 border-stone-100 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className={`text-xs font-semibold rounded-md ${
                          call.status === 200 ? 'border-emerald-300 text-emerald-700 bg-emerald-50' : 'border-amber-300 text-amber-700 bg-amber-50'
                        }`}>
                          {call.method}
                        </Badge>
                        <Badge variant="outline" className="text-xs font-semibold border-stone-300 text-stone-600 bg-white rounded-md">
                          {call.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-stone-700 font-mono bg-white px-2 py-1 rounded border border-stone-100">{call.endpoint}</div>
                      <div className="text-xs text-stone-400 mt-2 font-medium">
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
