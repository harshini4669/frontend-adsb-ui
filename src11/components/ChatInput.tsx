import { useState } from "react";
import "leaflet/dist/leaflet.css";

export default function ChatInput({ onSend, disabled }: { onSend: (q: string)=>void; disabled?: boolean; }) {
  const [q, setQ] = useState("");

  function submit() {
    const t = q.trim();
    if (!t || disabled) return;
    onSend(t);
    setQ("");
  }

  return (
    <div className="flex gap-2">
      <textarea
        className="w-full h-24 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Ask about flights, e.g. “Any flights above 20,000 ft and 300 km/h?”"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
        }}
      />
      <button
        className="px-4 py-2 rounded-xl bg-blue-600 text-white disabled:opacity-50 self-end"
        disabled={!q.trim() || !!disabled}
        onClick={submit}
      >
        Send
      </button>
    </div>
  );
}
