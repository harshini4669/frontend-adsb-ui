import { useEffect, useMemo, useState } from "react";
import { QueryClient, QueryClientProvider, useMutation } from "@tanstack/react-query";
import { askBackend } from "./api";
import type { ChatMessage } from "./types";
import { loadHistory, saveHistory, clearHistory } from "./lib/chatstore";
import MessageList from "./components/MessageList";
import ChatInput from "./components/ChatInput";
import MapView from "./components/Map";


const qc = new QueryClient();

function AppInner() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory());
  const [lastUser, setLastUser] = useState<string | null>(null);

  useEffect(() => { saveHistory(messages); }, [messages]);

  const ask = useMutation({
    mutationFn: askBackend,
    onSuccess: (data) => {
      const assistant: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: data.answer ?? "(no answer)",
        ts: Date.now(),
      };
      setMessages((prev) => [...prev, assistant]);
    }
  });

  const sending = ask.isPending;

  function send(q: string) {
    const user: ChatMessage = { id: crypto.randomUUID(), role: "user", text: q, ts: Date.now() };
    setMessages((prev) => [...prev, user]);
    setLastUser(q);
    ask.mutate(q);
  }

  function regenerate() {
    if (!lastUser || sending) return;
    send(lastUser);
  }

  function reset() {
    clearHistory();
    setMessages([]);
    setLastUser(null);
  }

  const errorText = useMemo(() => (ask.isError ? (ask.error as Error).message : ""), [ask.isError, ask.error]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">ADS-B Flight Data RAG</h1>
          <div className="flex gap-2">
            <button className="px-3 py-2 rounded-lg bg-gray-200" onClick={regenerate} disabled={!lastUser || sending}>Regenerate</button>
            <button className="px-3 py-2 rounded-lg bg-gray-200" onClick={reset} disabled={sending}>Clear chat</button>
          </div>
        </header>

        <section className="grid lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-3">
            <MessageList items={messages} />
            {sending && <div className="text-sm text-gray-500 animate-pulse">Assistant is thinking…</div>}
            {errorText && <div className="text-sm text-red-600">Error: {errorText}</div>}
            <ChatInput onSend={send} disabled={sending} />
          </div>

          <div>
            <h2 className="text-lg font-medium mb-2">Map</h2>
            <MapView />
          </div>
        </section>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <AppInner />
    </QueryClientProvider>
  );
}
// src/App.tsx
// import { useEffect, useMemo, useState } from "react";
// import { QueryClient, QueryClientProvider, useMutation } from "@tanstack/react-query";
// import { askBackend } from "./api";
// import type { ChatMessage } from "./types";

// import {
//   loadHistory,
//   saveHistory,
//   clearHistory,
//   getCurrentSession,
// } from "./lib/chatstore";

// import MessageList from "./components/MessageList";
// import ChatInput from "./components/ChatInput";
// import MapView from "./components/Map";
// import Sidebar from "./components/sidebar";

// const qc = new QueryClient();

// function AppInner() {
//   // reload messages whenever the current session changes (Sidebar updates it in localStorage)
//   const [sessionId, setSessionId] = useState(getCurrentSession().id);
//   const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory());
//   const [lastUser, setLastUser] = useState<string | null>(null);

//   // watch for session switch (polling is simplest; replace with a storage event if you like)
//   useEffect(() => {
//     const id = setInterval(() => {
//       const cur = getCurrentSession();
//       if (cur.id !== sessionId) {
//         setSessionId(cur.id);
//         setMessages(cur.messages);
//         setLastUser(null);
//       }
//     }, 500);
//     return () => clearInterval(id);
//   }, [sessionId]);

//   // persist messages of the current session
//   useEffect(() => {
//     saveHistory(messages);
//   }, [messages]);

//   const ask = useMutation({
//     mutationFn: askBackend,
//     onSuccess: (data) => {
//       const assistant: ChatMessage = {
//         id: crypto.randomUUID(),
//         role: "assistant",
//         text: data.answer ?? "(no answer)",
//         ts: Date.now(),
//       };
//       setMessages((prev) => [...prev, assistant]);
//     },
//   });

//   const sending = ask.isPending;

//   function send(q: string) {
//     const user: ChatMessage = { id: crypto.randomUUID(), role: "user", text: q, ts: Date.now() };
//     setMessages((prev) => [...prev, user]);
//     setLastUser(q);
//     ask.mutate(q);
//   }

//   function regenerate() {
//     if (!lastUser || sending) return;
//     send(lastUser);
//   }

//   function reset() {
//     clearHistory();
//     setMessages([]);
//     setLastUser(null);
//   }

//   const errorText = useMemo(
//     () => (ask.isError ? (ask.error as Error).message : ""),
//     [ask.isError, ask.error]
//   );

//   return (
//     <div className="h-screen w-screen flex">
//       {/* Left rail */}
//       <Sidebar />

//       {/* Main area */}
//       <div className="flex-1 min-h-screen bg-gray-50">
//         <div className="max-w-6xl mx-auto p-6 space-y-6">
//           <header className="flex items-center justify-between">
//             <h1 className="text-2xl font-semibold">ADS-B Flight Data RAG</h1>
//             <div className="flex gap-2">
//               <button
//                 className="px-3 py-2 rounded-lg bg-gray-200"
//                 onClick={regenerate}
//                 disabled={!lastUser || sending}
//               >
//                 Regenerate
//               </button>
//               <button
//                 className="px-3 py-2 rounded-lg bg-gray-200"
//                 onClick={reset}
//                 disabled={sending}
//               >
//                 Clear chat
//               </button>
//             </div>
//           </header>

//           <section className="grid lg:grid-cols-2 gap-6">
//             <div className="flex flex-col gap-3">
//               <MessageList items={messages} />
//               {sending && (
//                 <div className="text-sm text-gray-500 animate-pulse">
//                   Assistant is thinking…
//                 </div>
//               )}
//               {errorText && <div className="text-sm text-red-600">Error: {errorText}</div>}
//               <ChatInput onSend={send} disabled={sending} />
//             </div>

//             <div>
//               <h2 className="text-lg font-medium mb-2">Map</h2>
//               <div className="h-[70vh] rounded-xl border overflow-hidden">
//                 <MapView />
//               </div>
//             </div>
//           </section>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <QueryClientProvider client={qc}>
//       <AppInner />
//     </QueryClientProvider>
//   );
// }
