"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const faqData = {
  booking: {
    keywords: ["book", "booking", "reserve", "schedule", "advance", "how to book", "change location", "drop location"],
    responses: [
      "To book a cab, enter your pickup and drop location, select a cab type, and confirm your booking.",
      "Yes, you can schedule a ride by choosing a future date and time while booking.",
      "Yes, you can change the drop location from the app/website, but the fare may be updated accordingly.",
    ],
  },
  pricing: {
    keywords: ["price", "fare", "cost", "payment", "pay", "receipt", "charge", "calculated", "surge"],
    responses: [
      "Fares are calculated based on distance, time, cab type, and surge pricing (if applicable).",
      "We accept UPI, debit/credit cards, digital wallets, and cash payments.",
      "Yes, a digital receipt will be sent to your registered email and app after every payment.",
    ],
  },
  cancellation: {
    keywords: ["cancel", "refund", "cancellation", "cancel fee"],
    responses: [
      "Yes, you can cancel your ride before pickup. A small cancellation fee may apply depending on timing.",
      "Refunds are automatically processed to your original payment method within 5–7 business days.",
    ],
  },
  driver: {
    keywords: ["driver", "safety", "safe", "verify", "share", "sos", "emergency", "verified", "background check"],
    responses: [
      "All our drivers are background-verified, licensed, and trained for customer safety.",
      "Yes, you can share your live ride status with friends or family through the app for added security.",
      "You can use the in-app SOS button to alert our support team and emergency contacts if you feel unsafe during a ride.",
    ],
  },
  package: {
    keywords: ["package", "delivery", "parcel", "send", "courier", "receiver", "otp", "restricted", "not allowed"],
    responses: [
      "To send a package, select 'Package Delivery,' enter pickup and drop details, provide receiver info, and confirm the booking.",
      "Restricted items include alcohol, explosives, perishable food, and illegal goods. Please check our guidelines.",
      "The receiver will be asked for an OTP or digital signature at the time of delivery for verification.",
    ],
  },
  support: {
    keywords: [
      "help",
      "support",
      "contact",
      "problem",
      "issue",
      "delayed",
      "lost",
      "found",
      "rate",
      "feedback",
      "hasn't arrived",
      "left item",
      "belongings",
    ],
    responses: [
      "You can track the driver's location in real-time. If delayed, you can contact the driver directly or rebook another cab.",
      "Use the app's 'Lost & Found' section or contact support immediately to help recover your belongings.",
      "Yes, after every ride you can rate your driver and provide feedback to help us improve our service.",
      "You can contact us through the in-app help section, email, or call our 24/7 customer support number.",
    ],
  },
  account: {
    keywords: ["account", "password", "reset", "login", "sign up", "register", "forgot password", "without account"],
    responses: [
      "Go to the login screen, click 'Forgot Password,' and follow the instructions sent to your email to reset it.",
      "You need an account to book rides for safety, tracking, and payment purposes.",
    ],
  },
  vehicles: {
    keywords: ["vehicle", "car", "cab type", "sedan", "suv", "hatchback", "features", "types of cars"],
    responses: [
      "We offer multiple vehicle types including Hatchback, Sedan, SUV, and Premium cars to suit your needs and budget.",
      "Each vehicle type has different features - Hatchbacks for budget rides, Sedans for comfort, SUVs for groups, and Premium for luxury travel.",
      "You can select your preferred vehicle type during booking based on passenger count and luggage requirements.",
    ],
  },
  coverage: {
    keywords: ["area", "coverage", "service area", "available", "location", "city", "where", "operate"],
    responses: [
      "CAB 5 operates in major cities and their surrounding areas. You can check availability by entering your location in the app.",
      "We're constantly expanding our service areas. If we're not in your area yet, you can sign up for notifications when we launch.",
    ],
  },
  corporate: {
    keywords: ["corporate", "business", "bulk", "company", "enterprise", "business account"],
    responses: [
      "Yes, we offer corporate accounts with bulk booking options, dedicated support, and customized billing solutions.",
      "Contact our corporate sales team through the app or website to set up a business account with special rates.",
    ],
  },
  loyalty: {
    keywords: ["loyalty", "discount", "offer", "promo", "coupon", "rewards", "points"],
    responses: [
      "We offer loyalty programs where you earn points on every ride that can be redeemed for discounts on future bookings.",
      "Check the 'Offers' section in the app for current promotions, discount codes, and special deals.",
      "Frequent riders get exclusive benefits including priority booking, special discounts, and reward points.",
    ],
  },
  accessibility: {
    keywords: ["accessibility", "wheelchair", "disabled", "special needs", "accessible", "handicap"],
    responses: [
      "We offer wheelchair-accessible vehicles and trained drivers to assist passengers with special needs.",
      "You can request an accessible vehicle during booking by selecting the accessibility option in vehicle preferences.",
      "Our drivers are trained to provide assistance to passengers with disabilities. Please mention any specific requirements while booking.",
    ],
  },
}

function findResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()

  // Check each category for keyword matches
  for (const [category, data] of Object.entries(faqData)) {
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        // Return a random response from the category
        const responses = data.responses
        return responses[Math.floor(Math.random() * responses.length)]
      }
    }
  }

  // Default response if no match found
  return "I'm POKO, your CAB 5 assistant! I can help you with booking, pricing, payments, package delivery, safety, vehicle types, corporate accounts, loyalty programs, accessibility features, and more. What would you like to know?"
}

export function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() && !isTyping) {
      // Add user message
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: inputValue.trim(),
      }
      setMessages((prev) => [...prev, userMessage])
      setInputValue("")

      // Simulate typing delay
      setIsTyping(true)
      setTimeout(() => {
        const response = findResponse(userMessage.content)
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
        }
        setMessages((prev) => [...prev, assistantMessage])
        setIsTyping(false)
      }, 800)
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 shadow-lg hover:bg-yellow-600 hover:shadow-xl transition-all"
          aria-label="Open chat support"
        >
          <MessageCircle className="h-6 w-6 text-black" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[380px] flex-col rounded-lg border border-gray-200 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-lg bg-yellow-500 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white font-bold">
                P
              </div>
              <div>
                <h3 className="font-bold text-black">POKO</h3>
                <p className="text-xs text-black/80">CAB 5 Support Assistant</p>
              </div>
            </div>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-black hover:bg-yellow-600"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <p className="font-semibold mb-2">👋 Hi! I'm POKO</p>
                <p className="text-sm">How can I help you with CAB 5 today?</p>
                <div className="mt-4 text-xs text-left bg-gray-50 p-3 rounded-lg">
                  <p className="font-semibold mb-2">I can help with:</p>
                  <ul className="space-y-1">
                    <li>• Booking & scheduling rides</li>
                    <li>• Pricing & payments</li>
                    <li>• Package delivery</li>
                    <li>• Driver safety & tracking</li>
                    <li>• Vehicle types & features</li>
                    <li>• Corporate & bulk bookings</li>
                    <li>• Loyalty programs & discounts</li>
                    <li>• Accessibility features</li>
                    <li>• Cancellations & refunds</li>
                    <li>• Account support</li>
                  </ul>
                </div>
              </div>
            )}
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.role === "user" ? "bg-yellow-500 text-black" : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg px-4 py-2">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" />
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.2s]" />
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                disabled={isTyping}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                className="bg-yellow-500 hover:bg-yellow-600 text-black"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
