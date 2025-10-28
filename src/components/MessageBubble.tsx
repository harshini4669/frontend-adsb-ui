import type { ChatMessage } from "../types"

function time(ts: number) {
  const d = new Date(ts)
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
}

export default function MessageBubble({ m }: { m: ChatMessage }) {
  const isUser = m.role === "user"
  return (
    <div className={`flex items-start gap-3 message-enter ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-white grid place-items-center font-bold shadow-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" />
          </svg>
        </div>
      )}
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-lg transition-all hover:shadow-xl
        ${
          isUser
            ? "bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-br-sm"
            : "bg-white text-gray-800 rounded-bl-sm border border-gray-100"
        }`}
      >
        <div className="whitespace-pre-wrap leading-relaxed">{m.text}</div>
        <div className={`text-[10px] mt-2 ${isUser ? "text-white/70" : "text-gray-400"}`}>{time(m.ts)}</div>
      </div>
      {isUser && (
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 text-white grid place-items-center font-bold shadow-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
      )}
    </div>
  )
}
