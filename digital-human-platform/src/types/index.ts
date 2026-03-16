export interface Message {
  id: number
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  progress?: number
  isTyping?: boolean
}

export interface Employee {
  id: string
  name: string
  role: string
  description: string
  avatar: string
  status: 'online' | 'busy' | 'offline'
  skills: string[]
  tasksCompleted: number
  successRate: number
  welcomeMessage: string
}

export interface Task {
  id: number
  name: string
  status: 'running' | 'completed' | 'pending' | 'error'
  progress: number
  employeeId: string
}

export interface LogEntry {
  id: number
  timestamp: Date
  type: 'info' | 'success' | 'error' | 'warning'
  message: string
}

export interface ApiCall {
  id: number
  endpoint: string
  method: string
  status: number
  timestamp: Date
}

export interface DashboardStats {
  totalTasks: number
  completedTasks: number
  activeEmployees: number
  successRate: number
  avgResponseTime: string
  totalApiCalls: number
}

export interface ActivityData {
  name: string
  tasks: number
  apiCalls: number
}

export type ViewMode = 'chat' | 'dashboard'
