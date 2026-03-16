import { useState, useRef, useEffect } from 'react'
import { Send, Upload, FileText, User, Bot, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Message, Employee } from '@/types'

interface ChatAreaProps {
  messages: Message[]
  currentEmployee: Employee | undefined
  onSendMessage: (text: string) => void
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarFallback className="bg-violet-600">
          <Bot className="w-4 h-4" />
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 max-w-2xl text-left">
        <div className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm bg-slate-800/80 text-gray-400 text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  )
}

export function ChatArea({ messages, currentEmployee, onSendMessage }: ChatAreaProps) {
  const [inputMessage, setInputMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isTyping = messages.some(m => m.isTyping)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage)
      setInputMessage('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-950 min-w-0">
      {/* Employee context bar */}
      {currentEmployee && (
        <div className="h-12 border-b border-slate-800/40 bg-slate-900/30 flex items-center px-5 gap-3 flex-shrink-0">
          <div className="w-6 h-6 rounded-md bg-violet-600/20 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white">{currentEmployee.name}</span>
            <span className="text-xs text-gray-500">|</span>
            <span className="text-xs text-gray-400">{currentEmployee.role}</span>
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-xs text-gray-500">
            <div className={`w-1.5 h-1.5 rounded-full ${
              currentEmployee.status === 'online' ? 'bg-emerald-500' :
              currentEmployee.status === 'busy' ? 'bg-amber-500' : 'bg-gray-500'
            }`} />
            {currentEmployee.status === 'online' ? '在线' : currentEmployee.status === 'busy' ? '忙碌' : '离线'}
          </div>
        </div>
      )}

      {/* Messages */}
      <ScrollArea className="flex-1">
        <div className="p-5 space-y-4">
          {messages.filter(m => !m.isTyping).map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className={message.sender === 'user' ? 'bg-blue-600' : 'bg-violet-600'}>
                  {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </AvatarFallback>
              </Avatar>
              <div className={`flex-1 max-w-2xl ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block px-4 py-2.5 text-sm leading-relaxed ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm'
                    : 'bg-slate-800/80 text-gray-200 rounded-2xl rounded-tl-sm'
                }`}>
                  {message.text}
                </div>
                {message.progress !== undefined && message.progress > 0 && (
                  <div className="mt-2 inline-block w-full max-w-sm">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                      <span>执行进度</span>
                      <span>{message.progress}%</span>
                    </div>
                    <Progress value={message.progress} className="h-1.5" />
                  </div>
                )}
                <p className="text-[11px] text-gray-600 mt-1">
                  {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input area */}
      <div className="border-t border-slate-800/40 bg-slate-900/30 p-4 flex-shrink-0">
        <div className="flex gap-2 mb-2.5">
          <Button variant="outline" size="sm" className="h-7 bg-slate-800/40 border-slate-700/40 text-gray-400 hover:bg-slate-700 hover:text-gray-200 text-xs">
            <FileText className="w-3.5 h-3.5 mr-1" />
            命令模板
          </Button>
          <Button variant="outline" size="sm" className="h-7 bg-slate-800/40 border-slate-700/40 text-gray-400 hover:bg-slate-700 hover:text-gray-200 text-xs">
            <Upload className="w-3.5 h-3.5 mr-1" />
            上传文件
          </Button>
        </div>
        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`向 ${currentEmployee?.name ?? '数字员工'} 发送指令...`}
            className="flex-1 h-10 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-gray-600 text-sm"
          />
          <Button
            onClick={handleSend}
            disabled={!inputMessage.trim()}
            className="h-10 w-10 bg-violet-600 hover:bg-violet-700 disabled:opacity-30 p-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
