"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, Send, X } from "lucide-react"
import { useBooking } from "@/contexts/BookingContext"
import { toast } from "sonner"

interface Message {
  id: string
  role: "user" | "assistant" | "error"
  content: string
}

const suggestions = [
  "What types of cars are available?",
  "How much time will the cab take to arrive?", 
  "Is any cab available near me?",
  "What will be the fare from Delhi to Noida?",
  "How is the price calculated?",
  "Help me book a cab",
  "Is the ride safe?",
  "What payment methods are available?"
]

export function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { setPickup, setDropoff } = useBooking()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setInputValue(suggestion)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const message = inputValue.trim()
    if (!message || isLoading) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user" as const,
      content: message,
    }
    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    setIsLoading(true)

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })

      const data = await response.json()

      if (response.ok && data.pickup && data.drop) {
        // Update booking form via context
        setPickup(data.pickup)
        setDropoff(data.drop)
        
        // Show success
        toast.success(`Fare: ₹${data.fare} | Pickup & Drop filled in booking form!`)
        
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant" as const,
          content: data.message || `Pickup: ${data.pickup}, Drop: ${data.drop}, Fare: ₹${data.fare}`,
        }
        setMessages((prev) => [...prev, assistantMessage])
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "error" as const,
          content: data.message || data.error || "Sorry, couldn't parse your request. Try a suggestion above.",
        }
        setMessages((prev) => [...prev, errorMessage])
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "error" as const,
        content: "Network error. Please try again.",
      }
      setMessages((prev) => [...prev, errorMessage])
      console.error('Chat error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([])
    setInputValue("")
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[1000] flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 shadow-lg hover:bg-yellow-600 hover:shadow-xl transition-all duration-200 sm:bottom-8 sm:right-8"
          aria-label="Open POKO AI Assistant"
        >
          <MessageCircle className="h-6 w-6 text-black" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[1000] flex h-[min(80vh,500px)] w-[min(90vw,380px)] flex-col rounded-2xl border border-gray-200 bg-white shadow-2xl sm:h-[500px] sm:w-[380px]">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-yellow-500 to-yellow-600 px-4 py-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gray-900 to-black text-white font-bold text-lg shadow-lg">
                POKO
              </div>
              <div>
                <h3 className="font-bold text-lg text-black tracking-tight">POKO AI</h3>
                <p className="text-xs text-black/70 font-medium">Book rides instantly 🚗</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <Button
                  onClick={clearChat}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-black/70 hover:bg-white/50 hover:text-black"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
              <Button
                onClick={() => setIsOpen(false)}
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-black/70 hover:bg-white/50 hover:text-black"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center flex-1 text-center py-8 text-gray-500">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-4">
                  <MessageCircle className="h-8 w-8 text-yellow-600" />
                </div>
                <p className="font-semibold text-lg mb-2 text-gray-800">👋 Hi! I'm POKO AI</p>
                <p className="text-sm mb-8 max-w-[250px]">Ask me to book a ride! I'll auto-fill your booking form.</p>
                <div className="w-full space-y-2">
                  {suggestions.map((suggestion, index) => (
                    <Button
                      key={suggestion}
                      variant="outline"
                      className="w-full justify-start h-12 px-4 py-2 text-sm border-gray-200 hover:bg-yellow-50 hover:border-yellow-300 hover:text-yellow-700 transition-all duration-200"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
                        message.role === "user" 
                          ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black" 
                          : message.role === "error"
                          ? "bg-red-50 border border-red-200 text-red-800"
                          : "bg-gradient-to-r from-gray-50 to-gray-100 text-gray-900 border"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl px-4 py-3 border shadow-sm">
                      <div className="flex gap-1.5 items-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 animate-bounce" />
                        <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 animate-bounce [animation-delay:0.1s]" />
                        <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 animate-bounce [animation-delay:0.2s]" />
                        <span className="ml-2 text-xs text-gray-500 font-medium">POKO is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4 bg-gradient-to-b from-gray-50/50 to-white">
            <div className="flex gap-2.5">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me to book a ride 🚗 (e.g., Book cab from Office to Home)"
                disabled={isLoading}
                className="flex-1 h-12 bg-white/80 backdrop-blur-sm border-gray-200 focus:border-yellow-400 focus:ring-yellow-200 text-base placeholder-gray-500"
              />
              <Button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="h-12 w-12 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black shadow-lg hover:shadow-xl transition-all duration-200 flex-shrink-0"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            {suggestions.length > 0 && messages.length === 0 && (
              <p className="text-xs text-gray-500 mt-2 text-center">
                Click a suggestion or type your own request
              </p>
            )}
          </form>
        </div>
      )}
    </>
  )
}

