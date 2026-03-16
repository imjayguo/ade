import { CheckCircle, Users, Zap, Clock, TrendingUp, Activity } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import type { Employee, DashboardStats, ActivityData } from '@/types'

interface DashboardViewProps {
  stats: DashboardStats
  activityData: ActivityData[]
  employeePerformance: { name: string; tasks: number; rate: number }[]
  employees: Employee[]
}

function StatCard({ icon, label, value, subtext, color }: {
  icon: React.ReactNode
  label: string
  value: string | number
  subtext?: string
  color: string
}) {
  return (
    <Card className="bg-slate-800/40 border-slate-700/40">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] text-gray-500 mb-1">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
            {subtext && <p className="text-[11px] text-gray-500 mt-1">{subtext}</p>}
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardView({ stats, activityData, employeePerformance, employees }: DashboardViewProps) {
  return (
    <div className="flex-1 bg-slate-950 min-w-0">
      <ScrollArea className="h-full">
        <div className="p-6 space-y-6 max-w-6xl mx-auto">
          {/* Page header */}
          <div>
            <h2 className="text-xl font-bold text-white">仪表盘</h2>
            <p className="text-sm text-gray-500 mt-1">数字员工运行状态总览</p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            <StatCard
              icon={<CheckCircle className="w-5 h-5 text-emerald-400" />}
              label="总任务数"
              value={stats.totalTasks.toLocaleString()}
              subtext="本月累计"
              color="bg-emerald-500/10"
            />
            <StatCard
              icon={<TrendingUp className="w-5 h-5 text-blue-400" />}
              label="完成任务"
              value={stats.completedTasks.toLocaleString()}
              subtext={`${((stats.completedTasks / stats.totalTasks) * 100).toFixed(1)}% 完成率`}
              color="bg-blue-500/10"
            />
            <StatCard
              icon={<Users className="w-5 h-5 text-violet-400" />}
              label="活跃员工"
              value={stats.activeEmployees}
              subtext={`共 ${employees.length} 名员工`}
              color="bg-violet-500/10"
            />
            <StatCard
              icon={<Zap className="w-5 h-5 text-amber-400" />}
              label="成功率"
              value={`${stats.successRate}%`}
              color="bg-amber-500/10"
            />
            <StatCard
              icon={<Clock className="w-5 h-5 text-cyan-400" />}
              label="平均响应"
              value={stats.avgResponseTime}
              color="bg-cyan-500/10"
            />
            <StatCard
              icon={<Activity className="w-5 h-5 text-rose-400" />}
              label="API 调用"
              value={stats.totalApiCalls.toLocaleString()}
              subtext="本月累计"
              color="bg-rose-500/10"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-slate-800/40 border-slate-700/40">
              <CardContent className="p-4">
                <h3 className="text-sm font-semibold text-white mb-4">本周任务趋势</h3>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activityData}>
                      <defs>
                        <linearGradient id="taskGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', fontSize: '12px' }}
                        labelStyle={{ color: '#e2e8f0' }}
                        itemStyle={{ color: '#a78bfa' }}
                      />
                      <Area type="monotone" dataKey="tasks" stroke="#8b5cf6" fill="url(#taskGradient)" strokeWidth={2} name="任务数" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 border-slate-700/40">
              <CardContent className="p-4">
                <h3 className="text-sm font-semibold text-white mb-4">API 调用趋势</h3>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', fontSize: '12px' }}
                        labelStyle={{ color: '#e2e8f0' }}
                        itemStyle={{ color: '#38bdf8' }}
                      />
                      <Bar dataKey="apiCalls" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="API 调用" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Employee performance */}
          <Card className="bg-slate-800/40 border-slate-700/40">
            <CardContent className="p-4">
              <h3 className="text-sm font-semibold text-white mb-4">员工绩效</h3>
              <div className="space-y-3">
                {employeePerformance.map((emp) => {
                  const employee = employees.find(e => e.name === emp.name)
                  return (
                    <div key={emp.name} className="flex items-center gap-3 p-2.5 bg-slate-800/30 rounded-lg">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {employee?.avatar ?? emp.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-white">{emp.name}</span>
                            {employee && (
                              <Badge variant="outline" className="text-[10px] h-4 border-gray-700 text-gray-400">
                                {employee.role}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-xs">
                            <span className="text-gray-400">{emp.tasks.toLocaleString()} 任务</span>
                            <span className="text-emerald-400 font-medium">{emp.rate}%</span>
                          </div>
                        </div>
                        <Progress value={emp.rate} className="h-1" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  )
}
