import type { ChatMessage } from "../types";

function time(ts: number) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessageBubble({ m }: { m: ChatMessage }) {
  const isUser = m.role === "user";
  return (
    <div className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-8 w-8 rounded-full bg-blue-600 text-white grid place-items-center font-semibold">A</div>
      )}
      <div className={`max-w-[80%] rounded-2xl px-4 py-2 shadow
        ${isUser ? "bg-blue-600 text-white rounded-br-sm" : "bg-gray-100 text-gray-900 rounded-bl-sm"}`}>
        <div className="whitespace-pre-wrap">{m.text}</div>
        <div className={`text-[11px] mt-1 ${isUser ? "text-white/70" : "text-gray-500"}`}>{time(m.ts)}</div>
      </div>
      {isUser && (
        <div className="h-8 w-8 rounded-full bg-gray-800 text-white grid place-items-center font-semibold">U</div>
      )}
    </div>
  );
}
