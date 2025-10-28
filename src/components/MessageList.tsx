"use client"

import { useEffect, useRef } from "react"
import type { ChatMessage } from "../types"
import MessageBubble from "./MessageBubble"

export default function MessageList({ items }: { items: ChatMessage[] }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" })
  }, [items])

  return (
    <div
      ref={ref}
      className="h-[65vh] overflow-y-auto space-y-4 p-4 bg-gradient-to-b from-gray-50 to-white rounded-2xl border border-gray-200 shadow-inner"
    >
      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-purple-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready for Takeoff</h3>
          <p className="text-sm text-gray-500 max-w-xs">Ask me anything about flights, altitudes, speeds, or routes!</p>
        </div>
      )}
      {items.map((m) => (
        <MessageBubble key={m.id} m={m} />
      ))}
    </div>
  )
}
