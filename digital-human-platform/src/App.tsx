import { useState, useCallback } from 'react'
import './App.css'
import { Header } from '@/components/layout/Header'
import { EmployeeSidebar } from '@/components/layout/EmployeeSidebar'
import { ChatArea } from '@/components/layout/ChatArea'
import { MonitorPanel } from '@/components/layout/MonitorPanel'
import { DashboardView } from '@/components/dashboard/DashboardView'
import { employees } from '@/data/employees'
import { initialTasks, initialLogs, initialApiCalls, dashboardStats, weeklyActivityData, employeePerformanceData } from '@/data/mockData'
import type { Message, ViewMode } from '@/types'

function App() {
  const [selectedEmployee, setSelectedEmployee] = useState('devin')
  const [viewMode, setViewMode] = useState<ViewMode>('chat')
  const [runMode, setRunMode] = useState<'auto' | 'manual'>('auto')
  const [currentModel] = useState('GPT-4')

  const currentEmployee = employees.find(e => e.id === selectedEmployee)

  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(() => {
    const map: Record<string, Message[]> = {}
    for (const emp of employees) {
      map[emp.id] = [
        {
          id: 1,
          text: emp.welcomeMessage,
          sender: 'ai',
          timestamp: new Date(),
        }
      ]
    }
    return map
  })

  const currentMessages = messagesMap[selectedEmployee] ?? []

  const handleSendMessage = useCallback((text: string) => {
    const employeeId = selectedEmployee
    const emp = employees.find(e => e.id === employeeId)

    setMessagesMap(prev => {
      const prevMessages = prev[employeeId] ?? []
      const newMessage: Message = {
        id: prevMessages.length + 1,
        text,
        sender: 'user',
        timestamp: new Date(),
      }
      return { ...prev, [employeeId]: [...prevMessages, newMessage] }
    })

    // Simulate typing indicator
    setTimeout(() => {
      setMessagesMap(prev => {
        const prevMessages = prev[employeeId] ?? []
        return {
          ...prev,
          [employeeId]: [...prevMessages, { id: prevMessages.length + 1, text: '', sender: 'ai', timestamp: new Date(), isTyping: true }]
        }
      })
    }, 300)

    // Simulate AI response
    setTimeout(() => {
      setMessagesMap(prev => {
        const prevMessages = (prev[employeeId] ?? []).filter(m => !m.isTyping)
        const response = getAiResponse(emp?.id ?? 'devin', text)
        const aiResponse: Message = {
          id: prevMessages.length + 1,
          text: response,
          sender: 'ai',
          timestamp: new Date(),
          progress: Math.floor(Math.random() * 60) + 20,
        }
        return { ...prev, [employeeId]: [...prevMessages, aiResponse] }
      })
    }, 1500)
  }, [selectedEmployee])

  const handleSelectEmployee = useCallback((id: string) => {
    setSelectedEmployee(id)
    setViewMode('chat')
  }, [])

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      <Header
        currentModel={currentModel}
        runMode={runMode}
        viewMode={viewMode}
        onRunModeChange={setRunMode}
        onViewModeChange={setViewMode}
      />

      <div className="flex-1 flex overflow-hidden">
        <EmployeeSidebar
          employees={employees}
          selectedEmployee={selectedEmployee}
          onSelectEmployee={handleSelectEmployee}
        />

        {viewMode === 'chat' ? (
          <>
            <ChatArea
              messages={currentMessages}
              currentEmployee={currentEmployee}
              onSendMessage={handleSendMessage}
            />
            <MonitorPanel
              tasks={initialTasks.filter(t => t.employeeId === selectedEmployee)}
              logs={initialLogs}
              apiCalls={initialApiCalls}
            />
          </>
        ) : (
          <DashboardView
            stats={dashboardStats}
            activityData={weeklyActivityData}
            employeePerformance={employeePerformanceData}
            employees={employees}
          />
        )}
      </div>
    </div>
  )
}

function getAiResponse(employeeId: string, userMessage: string): string {
  const lowerMsg = userMessage.toLowerCase()

  const responseMap: Record<string, Record<string, string>> = {
    devin: {
      default: '我已经收到你的指令。正在分析需求并开始执行任务，我会实时更新进度...',
      code: '好的，我正在为你编写代码。将采用最佳实践并确保代码质量，完成后会提交代码审查。',
      debug: '让我来帮你排查这个问题。我会先查看错误日志，然后逐步定位根本原因。',
      deploy: '收到部署请求。我将检查构建状态，运行测试套件，然后执行部署流程。',
    },
    analyst: {
      default: '好的，我来帮你分析这些数据。我会先进行数据清洗，然后生成可视化报告...',
      report: '我正在为你生成分析报告。报告将包含关键指标、趋势分析和可行的建议。',
      data: '让我来处理这个数据集。我会进行统计分析并提取有价值的洞察信息。',
    },
    designer: {
      default: '了解你的设计需求了！我将从用户体验角度出发，为你制作一套设计方案...',
      ui: '我正在设计界面原型。将遵循设计系统规范，确保视觉一致性和可用性。',
      prototype: '好的，我来制作交互原型。会包含完整的用户流程和动效设计。',
    },
    security: {
      default: '收到安全检查请求。我将进行全面的安全审计，检查潜在的安全漏洞...',
      scan: '正在启动安全扫描。将检查 OWASP Top 10 漏洞并生成详细报告。',
      audit: '我会对你的系统进行深度安全审计，包括代码审查、配置检查和渗透测试。',
    },
    writer: {
      default: '好的，我来帮你编写文档。将确保文档结构清晰、内容准确且易于理解...',
      api: '我正在为你编写 API 文档。会包含接口说明、请求参数、响应示例和错误码。',
      doc: '收到文档需求。我会按照技术写作最佳实践来组织和撰写内容。',
    },
    ops: {
      default: '收到运维任务。我将检查系统状态并执行相应的运维操作...',
      monitor: '正在检查系统监控指标。CPU、内存和网络状态将实时更新到仪表盘。',
      deploy: '好的，我来配置部署流水线。将包含构建、测试和发布三个阶段。',
    },
  }

  const employeeResponses = responseMap[employeeId] ?? responseMap.devin

  for (const [keyword, response] of Object.entries(employeeResponses)) {
    if (keyword !== 'default' && lowerMsg.includes(keyword)) {
      return response
    }
  }

  return employeeResponses.default
}

export default App
