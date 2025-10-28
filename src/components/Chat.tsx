import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { askBackend } from '../api'

export default function Chat({ onAnswer }: { onAnswer: (a: string, q: string) => void }) {
  const [q, setQ] = useState('')
  const m = useMutation({
    mutationFn: askBackend,
    onSuccess: (data) => {
      onAnswer(data.answer ?? '(no answer)', q)
      setQ('')
    },
  })

  return (
    <div className="space-y-2">
      <textarea
        className="w-full h-28 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Ask about flights, e.g. ‘Any flights above 20,000 ft and 300 km/h?’"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="flex gap-2">
        <button
          className="px-4 py-2 rounded-xl bg-blue-600 text-white disabled:opacity-50"
          disabled={!q.trim() || m.isPending}
          onClick={() => m.mutate(q.trim())}
        >
          {m.isPending ? 'Asking…' : 'Ask'}
        </button>
        <button className="px-4 py-2 rounded-xl bg-gray-100" onClick={() => setQ('')}>Clear</button>
      </div>
      {m.isError && <div className="text-sm text-red-600">{(m.error as Error).message}</div>}
    </div>
  )
}
