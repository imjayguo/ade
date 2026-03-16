import type { Task, LogEntry, ApiCall, DashboardStats, ActivityData } from '@/types'

export const initialTasks: Task[] = [
  { id: 1, name: '分析代码库结构', status: 'completed', progress: 100, employeeId: 'devin' },
  { id: 2, name: '生成 API 文档', status: 'running', progress: 65, employeeId: 'devin' },
  { id: 3, name: '优化数据库查询', status: 'pending', progress: 0, employeeId: 'devin' },
  { id: 4, name: '用户行为数据分析', status: 'running', progress: 42, employeeId: 'analyst' },
  { id: 5, name: '安全漏洞扫描', status: 'completed', progress: 100, employeeId: 'security' },
  { id: 6, name: '首页 UI 重构', status: 'running', progress: 78, employeeId: 'designer' },
  { id: 7, name: '部署流水线配置', status: 'completed', progress: 100, employeeId: 'ops' },
  { id: 8, name: '编写用户手册', status: 'pending', progress: 0, employeeId: 'writer' },
]

export const initialLogs: LogEntry[] = [
  { id: 1, timestamp: new Date(Date.now() - 300000), type: 'info', message: '开始执行任务: 分析代码库结构' },
  { id: 2, timestamp: new Date(Date.now() - 240000), type: 'success', message: '成功连接到代码仓库' },
  { id: 3, timestamp: new Date(Date.now() - 180000), type: 'info', message: '正在扫描文件目录...' },
  { id: 4, timestamp: new Date(Date.now() - 120000), type: 'success', message: '代码库结构分析完成，共 156 个文件' },
  { id: 5, timestamp: new Date(Date.now() - 60000), type: 'warning', message: '检测到 3 个潜在的性能问题' },
  { id: 6, timestamp: new Date(Date.now() - 30000), type: 'info', message: '正在生成 API 文档...' },
  { id: 7, timestamp: new Date(), type: 'success', message: '已完成 65% 的 API 接口文档' },
]

export const initialApiCalls: ApiCall[] = [
  { id: 1, endpoint: '/api/v1/analyze/structure', method: 'POST', status: 200, timestamp: new Date(Date.now() - 300000) },
  { id: 2, endpoint: '/api/v1/repo/connect', method: 'POST', status: 200, timestamp: new Date(Date.now() - 240000) },
  { id: 3, endpoint: '/api/v1/files/scan', method: 'GET', status: 200, timestamp: new Date(Date.now() - 180000) },
  { id: 4, endpoint: '/api/v1/docs/generate', method: 'POST', status: 202, timestamp: new Date(Date.now() - 60000) },
  { id: 5, endpoint: '/api/v1/performance/check', method: 'GET', status: 200, timestamp: new Date(Date.now() - 30000) },
]

export const dashboardStats: DashboardStats = {
  totalTasks: 1247,
  completedTasks: 1189,
  activeEmployees: 5,
  successRate: 97.8,
  avgResponseTime: '1.2s',
  totalApiCalls: 8456,
}

export const weeklyActivityData: ActivityData[] = [
  { name: '周一', tasks: 42, apiCalls: 320 },
  { name: '周二', tasks: 58, apiCalls: 450 },
  { name: '周三', tasks: 35, apiCalls: 280 },
  { name: '周四', tasks: 67, apiCalls: 520 },
  { name: '周五', tasks: 49, apiCalls: 390 },
  { name: '周六', tasks: 23, apiCalls: 180 },
  { name: '周日', tasks: 18, apiCalls: 140 },
]

export const employeePerformanceData = [
  { name: 'Devin', tasks: 1284, rate: 98.5 },
  { name: 'Ada', tasks: 856, rate: 97.2 },
  { name: 'Luna', tasks: 623, rate: 96.8 },
  { name: 'Shield', tasks: 412, rate: 99.1 },
  { name: 'Echo', tasks: 935, rate: 97.8 },
  { name: 'Atlas', tasks: 1057, rate: 98.0 },
]
