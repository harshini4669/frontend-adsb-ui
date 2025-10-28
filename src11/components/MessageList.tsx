import { useEffect, useRef } from "react";
import type { ChatMessage } from "../types";
import MessageBubble from "./MessageBubble";

export default function MessageList({ items }: { items: ChatMessage[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [items]);
  return (
    <div ref={ref} className="h-[60vh] overflow-y-auto space-y-4 p-2 bg-white rounded-xl border border-gray-200">
      {items.length === 0 && (
        <div className="text-sm text-gray-500 p-4">Ask something to get started.</div>
      )}
      {items.map((m) => <MessageBubble key={m.id} m={m} />)}
    </div>
  );
}
