import { Bot, ChevronDown, Play, Pause, User, Settings, LayoutDashboard, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import type { ViewMode } from '@/types'

interface HeaderProps {
  currentModel: string
  runMode: 'auto' | 'manual'
  viewMode: ViewMode
  onRunModeChange: (mode: 'auto' | 'manual') => void
  onViewModeChange: (mode: ViewMode) => void
}

export function Header({ currentModel, runMode, viewMode, onRunModeChange, onViewModeChange }: HeaderProps) {
  return (
    <header className="h-14 border-b border-slate-800/60 bg-slate-900/80 backdrop-blur-sm flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">数字员工平台</h1>
        </div>

        <div className="h-6 w-px bg-slate-700/60 mx-1" />

        <TooltipProvider delayDuration={200}>
          <div className="flex bg-slate-800/60 rounded-lg p-0.5 gap-0.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onViewModeChange('chat')}
                  className={`h-7 px-3 ${viewMode === 'chat' ? 'bg-violet-600 text-white hover:bg-violet-700' : 'text-gray-400 hover:text-white hover:bg-slate-700'}`}
                >
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                  对话
                </Button>
              </TooltipTrigger>
              <TooltipContent>与数字员工对话</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onViewModeChange('dashboard')}
                  className={`h-7 px-3 ${viewMode === 'dashboard' ? 'bg-violet-600 text-white hover:bg-violet-700' : 'text-gray-400 hover:text-white hover:bg-slate-700'}`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 mr-1.5" />
                  仪表盘
                </Button>
              </TooltipTrigger>
              <TooltipContent>查看数据统计</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">模型</span>
          <Button variant="outline" size="sm" className="h-7 bg-slate-800/60 border-slate-700/60 text-gray-300 hover:bg-slate-700 text-xs">
            {currentModel}
            <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
          </Button>
        </div>

        <div className="h-6 w-px bg-slate-700/60" />

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">运行模式</span>
          <div className="flex bg-slate-800/60 rounded-lg p-0.5 gap-0.5">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onRunModeChange('auto')}
              className={`h-7 px-2.5 text-xs ${runMode === 'auto' ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'text-gray-400 hover:text-white hover:bg-slate-700'}`}
            >
              <Play className="w-3 h-3 mr-1" />
              自动
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onRunModeChange('manual')}
              className={`h-7 px-2.5 text-xs ${runMode === 'manual' ? 'bg-amber-600 text-white hover:bg-amber-700' : 'text-gray-400 hover:text-white hover:bg-slate-700'}`}
            >
              <Pause className="w-3 h-3 mr-1" />
              手动
            </Button>
          </div>
        </div>

        <div className="h-6 w-px bg-slate-700/60" />

        <div className="flex items-center gap-1.5">
          <Avatar className="w-7 h-7">
            <AvatarFallback className="bg-violet-600 text-xs">
              <User className="w-3.5 h-3.5" />
            </AvatarFallback>
          </Avatar>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-7 w-7">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
