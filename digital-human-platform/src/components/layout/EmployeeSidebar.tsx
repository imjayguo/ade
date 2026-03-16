import { useState } from 'react'
import { Search, Info, Bot, BarChart3, Palette, Shield, FileText, Server } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import type { Employee } from '@/types'

interface EmployeeSidebarProps {
  employees: Employee[]
  selectedEmployee: string
  onSelectEmployee: (id: string) => void
}

const employeeIcons: Record<string, React.ReactNode> = {
  devin: <Bot className="w-4.5 h-4.5" />,
  analyst: <BarChart3 className="w-4.5 h-4.5" />,
  designer: <Palette className="w-4.5 h-4.5" />,
  security: <Shield className="w-4.5 h-4.5" />,
  writer: <FileText className="w-4.5 h-4.5" />,
  ops: <Server className="w-4.5 h-4.5" />,
}

export function EmployeeSidebar({ employees, selectedEmployee, onSelectEmployee }: EmployeeSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [detailEmployee, setDetailEmployee] = useState<Employee | null>(null)

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.includes(searchQuery)
  )

  const statusText: Record<string, string> = {
    online: '在线',
    busy: '忙碌',
    offline: '离线',
  }

  const statusColor: Record<string, string> = {
    online: 'bg-emerald-500',
    busy: 'bg-amber-500',
    offline: 'bg-gray-500',
  }

  return (
    <>
      <div className="w-64 border-r border-slate-800/60 bg-slate-900/50 flex flex-col flex-shrink-0">
        <div className="p-3 border-b border-slate-800/40">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索员工..."
              className="h-8 pl-8 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-gray-600 text-xs"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            <div className="px-2 py-1.5">
              <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                数字员工 ({filteredEmployees.length})
              </span>
            </div>
            {filteredEmployees.map((employee) => (
              <button
                key={employee.id}
                onClick={() => onSelectEmployee(employee.id)}
                className={`w-full p-2.5 rounded-lg flex items-center gap-2.5 transition-all duration-200 group ${
                  selectedEmployee === employee.id
                    ? 'bg-violet-600/20 border border-violet-500/30 text-white'
                    : 'bg-transparent text-gray-400 hover:bg-slate-800/60 hover:text-gray-200 border border-transparent'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  selectedEmployee === employee.id
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                    : 'bg-slate-800 text-gray-400 group-hover:text-gray-300'
                }`}>
                  {employeeIcons[employee.id] ?? <Bot className="w-4.5 h-4.5" />}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-sm truncate">{employee.name}</span>
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusColor[employee.status]}`} />
                  </div>
                  <div className="text-[11px] opacity-60 truncate">{employee.role}</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setDetailEmployee(employee)
                  }}
                  className="opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity p-1"
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              </button>
            ))}
          </div>
        </ScrollArea>

        <div className="p-3 border-t border-slate-800/40">
          <div className="flex items-center justify-between text-[11px] text-gray-500">
            <span>{employees.filter(e => e.status === 'online').length} 在线</span>
            <span>{employees.filter(e => e.status === 'busy').length} 忙碌</span>
            <span>{employees.filter(e => e.status === 'offline').length} 离线</span>
          </div>
        </div>
      </div>

      <Dialog open={!!detailEmployee} onOpenChange={() => setDetailEmployee(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-md">
          {detailEmployee && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {detailEmployee.avatar}
                  </div>
                  <div>
                    <DialogTitle className="text-white text-lg">{detailEmployee.name}</DialogTitle>
                    <DialogDescription className="text-gray-400 flex items-center gap-2">
                      {detailEmployee.role}
                      <span className={`inline-flex items-center gap-1 text-xs`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusColor[detailEmployee.status]}`} />
                        {statusText[detailEmployee.status]}
                      </span>
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 mt-2">
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 mb-2">简介</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">{detailEmployee.description}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-gray-400 mb-2">技能标签</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {detailEmployee.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="border-violet-500/30 text-violet-300 text-xs bg-violet-500/10">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-800/60 rounded-lg p-3">
                    <div className="text-2xl font-bold text-white">{detailEmployee.tasksCompleted.toLocaleString()}</div>
                    <div className="text-xs text-gray-400">完成任务数</div>
                  </div>
                  <div className="bg-slate-800/60 rounded-lg p-3">
                    <div className="text-2xl font-bold text-emerald-400">{detailEmployee.successRate}%</div>
                    <div className="text-xs text-gray-400">成功率</div>
                    <Progress value={detailEmployee.successRate} className="h-1 mt-2" />
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
