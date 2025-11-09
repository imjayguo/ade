import { useState } from 'react'
import './App.css'
import { Send, Mic, Video, Settings, User, MessageSquare, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface Message {
  id: number
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '你好！我是你的数字人助手。我可以帮助你解答问题、提供建议，或者只是陪你聊天。有什么我可以帮助你的吗？',
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)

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
          text: '我理解了你的问题。作为数字人助手，我会尽力为你提供帮助。这是一个演示平台，展示了数字人交互的可能性。',
          sender: 'ai',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, aiResponse])
      }, 1000)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">数字人交互平台</h1>
              <p className="text-xs text-gray-400">Digital Human Interaction Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
              在线
            </Badge>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-black/40 border-white/10 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  数字人视频
                </CardTitle>
                <CardDescription className="text-gray-400">
                  实时交互的数字人形象
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {isVideoOn ? (
                      <div className="text-center">
                        <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
                          <User className="w-16 h-16 text-white" />
                        </div>
                        <p className="text-white text-lg font-medium">数字人助手</p>
                        <p className="text-gray-400 text-sm">正在聆听...</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Video className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                        <p className="text-gray-400">视频已关闭</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      {isVideoOn ? '关闭视频' : '开启视频'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsRecording(!isRecording)}
                      className={`${
                        isRecording ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400' : 'bg-white/10 hover:bg-white/20 text-white'
                      } border-white/20`}
                    >
                      <Mic className="w-4 h-4 mr-2" />
                      {isRecording ? '停止录音' : '开始录音'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  对话历史
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className={message.sender === 'user' ? 'bg-blue-500' : 'bg-purple-500'}>
                          {message.sender === 'user' ? 'U' : 'AI'}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`flex-1 max-w-md ${
                          message.sender === 'user' ? 'text-right' : 'text-left'
                        }`}
                      >
                        <div
                          className={`inline-block px-4 py-2 rounded-lg ${
                            message.sender === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white/10 text-white'
                          }`}
                        >
                          {message.text}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {message.timestamp.toLocaleTimeString('zh-CN', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-black/40 border-white/10 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white">快速操作</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white" variant="default">
                  开始新对话
                </Button>
                <Button className="w-full bg-white/10 hover:bg-white/20 text-white" variant="secondary">
                  查看历史记录
                </Button>
                <Button className="w-full bg-white/10 hover:bg-white/20 text-white" variant="secondary">
                  个性化设置
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white">功能特点</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-gray-300">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                  <p>实时语音交互</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                  <p>智能对话理解</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                  <p>多语言支持</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                  <p>情感识别与表达</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                  <p>个性化定制</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="mt-6 bg-black/40 border-white/10 backdrop-blur-lg">
          <CardContent className="p-4">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="输入消息..."
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
              <Button
                onClick={handleSendMessage}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App
