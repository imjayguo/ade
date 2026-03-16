import { CheckCircle, Clock, AlertCircle, Activity, Terminal, FileCode } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Task, LogEntry, ApiCall } from '@/types'

interface MonitorPanelProps {
  tasks: Task[]
  logs: LogEntry[]
  apiCalls: ApiCall[]
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'running':
      return <Activity className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
    case 'completed':
      return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
    case 'pending':
      return <Clock className="w-3.5 h-3.5 text-gray-500" />
    case 'error':
      return <AlertCircle className="w-3.5 h-3.5 text-red-400" />
    default:
      return null
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case 'running': return '进行中'
    case 'completed': return '已完成'
    case 'pending': return '等待中'
    case 'error': return '出错'
    default: return status
  }
}

function getLogIcon(type: string) {
  switch (type) {
    case 'success':
      return <CheckCircle className="w-3 h-3 text-emerald-400 flex-shrink-0" />
    case 'error':
      return <AlertCircle className="w-3 h-3 text-red-400 flex-shrink-0" />
    case 'warning':
      return <AlertCircle className="w-3 h-3 text-amber-400 flex-shrink-0" />
    default:
      return <Terminal className="w-3 h-3 text-blue-400 flex-shrink-0" />
  }
}

export function MonitorPanel({ tasks, logs, apiCalls }: MonitorPanelProps) {
  const runningCount = tasks.filter(t => t.status === 'running').length
  const completedCount = tasks.filter(t => t.status === 'completed').length

  return (
    <div className="w-80 border-l border-slate-800/60 bg-slate-900/50 flex flex-col flex-shrink-0">
      <Tabs defaultValue="tasks" className="flex-1 flex flex-col">
        <div className="p-2 border-b border-slate-800/40 flex-shrink-0">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 h-8">
            <TabsTrigger value="tasks" className="text-[11px] data-[state=active]:bg-violet-600 data-[state=active]:text-white">
              任务 ({tasks.length})
            </TabsTrigger>
            <TabsTrigger value="logs" className="text-[11px] data-[state=active]:bg-violet-600 data-[state=active]:text-white">
              日志
            </TabsTrigger>
            <TabsTrigger value="api" className="text-[11px] data-[state=active]:bg-violet-600 data-[state=active]:text-white">
              API
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="tasks" className="flex-1 m-0 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-3 space-y-3">
              <div className="flex items-center gap-2 text-[11px] text-gray-500">
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-blue-400" /> {runningCount} 运行中
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-emerald-400" /> {completedCount} 已完成
                </span>
              </div>

              {tasks.map((task) => (
                <Card key={task.id} className="bg-slate-800/40 border-slate-700/40">
                  <CardContent className="p-2.5">
                    <div className="flex items-center gap-2 mb-1.5">
                      {getStatusIcon(task.status)}
                      <span className="text-xs text-white flex-1 truncate">{task.name}</span>
                    </div>
                    {task.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                          <span>{getStatusLabel(task.status)}</span>
                          <span>{task.progress}%</span>
                        </div>
                        <Progress value={task.progress} className="h-1" />
                      </div>
                    )}
                    {task.status === 'pending' && (
                      <div className="text-[10px] text-gray-600">{getStatusLabel(task.status)}</div>
                    )}
                  </CardContent>
                </Card>
              ))}

              <div className="mt-3 pt-3 border-t border-slate-800/40">
                <h4 className="text-[11px] font-medium text-gray-500 mb-2">执行结果文件</h4>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 p-2 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors">
                    <FileCode className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    <span className="text-xs text-gray-300 flex-1 truncate">api_docs.md</span>
                    <span className="text-[10px] text-gray-600">2.3 KB</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors">
                    <FileCode className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="text-xs text-gray-300 flex-1 truncate">analysis_report.json</span>
                    <span className="text-[10px] text-gray-600">15.7 KB</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors">
                    <FileCode className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span className="text-xs text-gray-300 flex-1 truncate">security_audit.pdf</span>
                    <span className="text-[10px] text-gray-600">42.1 KB</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="logs" className="flex-1 m-0 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-3 space-y-1.5">
              {logs.map((log) => (
                <div key={log.id} className="flex items-start gap-2 p-2 bg-slate-800/30 rounded text-[11px] hover:bg-slate-800/50 transition-colors">
                  {getLogIcon(log.type)}
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-300 leading-relaxed">{log.message}</div>
                    <div className="text-gray-600 mt-0.5">
                      {log.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="api" className="flex-1 m-0 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-3 space-y-2">
              {apiCalls.map((call) => (
                <Card key={call.id} className="bg-slate-800/40 border-slate-700/40">
                  <CardContent className="p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant="outline" className={`text-[10px] h-5 px-1.5 ${
                        call.method === 'GET' ? 'border-emerald-500/40 text-emerald-400' :
                        call.method === 'POST' ? 'border-blue-500/40 text-blue-400' :
                        'border-amber-500/40 text-amber-400'
                      }`}>
                        {call.method}
                      </Badge>
                      <Badge variant="outline" className={`text-[10px] h-5 px-1.5 ${
                        call.status < 300 ? 'border-emerald-500/40 text-emerald-400' :
                        call.status < 400 ? 'border-amber-500/40 text-amber-400' :
                        'border-red-500/40 text-red-400'
                      }`}>
                        {call.status}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-300 font-mono truncate">{call.endpoint}</div>
                    <div className="text-[10px] text-gray-600 mt-1">
                      {call.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  )
}
