"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Send, BookOpen, Loader2 } from "lucide-react"
import Image from "next/image"
import { TypingIndicator } from "./typing-indicator"
import { SuggestionChips } from "./suggestion-chips"

export function TranslatorChat() {
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput("")
  }

  const handleSuggestionClick = (suggestion: string) => {
    if (isLoading) return
    sendMessage({ text: suggestion })
  }

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center animate-fade-in">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-secondary shadow-xl mb-6">
              <Image
                src="/anime-assistant.jpg"
                alt="Kotoba-chan"
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Konnichiwa! I&apos;m Kotoba-chan! 🌸
            </h2>
            <p className="text-muted-foreground max-w-md mb-6">
              Send me any word and I&apos;ll help you understand its meaning, translate it, and show you how to use it with examples!
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 px-4 py-2 rounded-full">
              <BookOpen className="w-4 h-4" />
              <span>Try asking about a word below!</span>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 animate-fade-in ${
              message.role === "user" ? "flex-row-reverse" : ""
            }`}
          >
            {message.role === "assistant" && (
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary flex-shrink-0">
                <Image
                  src="/anime-assistant.jpg"
                  alt="Kotoba-chan"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
            )}
            
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                message.role === "user"
                  ? "bg-[#C1DBE8] text-[#43302E] rounded-br-md"
                  : "bg-[#FFFFFF] text-[#43302E] rounded-bl-md border border-border"
              }`}
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {message.parts.map((part, index) => {
                  if (part.type === "text") {
                    return <span key={index}>{part.text}</span>
                  }
                  return null
                })}
              </div>
            </div>

            {message.role === "user" && (
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground text-sm font-bold">You</span>
              </div>
            )}
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary flex-shrink-0">
              <Image
                src="/anime-assistant.jpg"
                alt="Kotoba-chan"
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            </div>
            <TypingIndicator />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 0 && (
        <SuggestionChips onSuggestionClick={handleSuggestionClick} />
      )}

      {/* Input Form */}
      <div className="border-t border-border bg-card/80 backdrop-blur-sm p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex gap-3 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a word to translate..."
                disabled={isLoading}
                className="w-full bg-input rounded-full px-5 py-3 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
          <p className="text-xs text-center text-muted-foreground mt-2">
            Powered by AI • Kotoba-chan is here to help you learn! 📚
          </p>
        </form>
      </div>
    </div>
  )
}
