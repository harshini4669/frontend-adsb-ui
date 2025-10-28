"use client"

import { useState } from "react"

export default function ChatInput({ onSend, disabled }: { onSend: (q: string) => void; disabled?: boolean }) {
  const [q, setQ] = useState("")

  function submit() {
    const t = q.trim()
    if (!t || disabled) return
    onSend(t)
    setQ("")
  }

  return (
    <div className="flex gap-3 items-end">
      <div className="flex-1 relative">
        <textarea
          className="w-full h-24 p-4 pr-12 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all resize-none shadow-sm"
          placeholder="Ask about flights, e.g. 'Any flights above 20,000 ft and 300 km/h?'"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              submit()
            }
          }}
        />
        <div className="absolute bottom-3 right-3 text-xs text-gray-400">{q.length}/500</div>
      </div>
      <button
        className="px-6 py-3 h-12 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
        disabled={!q.trim() || !!disabled}
        onClick={submit}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
        Send
      </button>
    </div>
  )
}
