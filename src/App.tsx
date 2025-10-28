"use client"

import { useEffect, useMemo, useState } from "react"
import { QueryClient, QueryClientProvider, useMutation } from "@tanstack/react-query"
import { askBackend } from "./api"
import type { ChatMessage } from "./types"
import { loadHistory, saveHistory, clearHistory } from "./lib/chatstore"
import MessageList from "./components/MessageList"
import ChatInput from "./components/ChatInput"
import MapView from "./components/Map"
import FlightLoader from "./components/FlightLoader"

const qc = new QueryClient()

function AppInner() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory())
  const [lastUser, setLastUser] = useState<string | null>(null)

  useEffect(() => {
    saveHistory(messages)
  }, [messages])

  const ask = useMutation({
    mutationFn: askBackend,
    onSuccess: (data) => {
      const assistant: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: data.answer ?? "(no answer)",
        ts: Date.now(),
      }
      setMessages((prev) => [...prev, assistant])
    },
  })

  const sending = ask.isPending

  function send(q: string) {
    const user: ChatMessage = { id: crypto.randomUUID(), role: "user", text: q, ts: Date.now() }
    setMessages((prev) => [...prev, user])
    setLastUser(q)
    ask.mutate(q)
  }

  function regenerate() {
    if (!lastUser || sending) return
    send(lastUser)
  }

  function reset() {
    clearHistory()
    setMessages([])
    setLastUser(null)
  }

  const errorText = useMemo(() => (ask.isError ? (ask.error as Error).message : ""), [ask.isError, ask.error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ADS-B Flight Assistant
              </h1>
              <p className="text-sm text-gray-500">Real-time flight data intelligence</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 font-semibold hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              onClick={regenerate}
              disabled={!lastUser || sending}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
              </svg>
              Regenerate
            </button>
            <button
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-100 to-pink-100 text-red-700 font-semibold hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              onClick={reset}
              disabled={sending}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
              </svg>
              Clear Chat
            </button>
          </div>
        </header>

        <section className="grid lg:grid-cols-2 gap-6">
          {/* Chat Section */}
          <div className="flex flex-col gap-4">
            <MessageList items={messages} />
            {sending && <FlightLoader />}
            {errorText && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-red-500 flex-shrink-0 mt-0.5"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
                <div>
                  <div className="font-semibold text-red-800">Error</div>
                  <div className="text-sm text-red-600">{errorText}</div>
                </div>
              </div>
            )}
            <ChatInput onSend={send} disabled={sending} />
          </div>

          {/* Map Section */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-purple-600">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  Live Flight Routes
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  Active
                </div>
              </div>
              <MapView />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-3">
                  <div className="text-2xl font-bold text-purple-600">{messages.length}</div>
                  <div className="text-xs text-gray-600">Total Messages</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-3">
                  <div className="text-2xl font-bold text-blue-600">5</div>
                  <div className="text-xs text-gray-600">Active Routes</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <AppInner />
    </QueryClientProvider>
  )
}
