export default function Answer({ question, answer }: { question: string; answer: string }) {
  if (!answer) return null
  return (
    <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
      <div className="text-xs text-gray-500">Q:</div>
      <div className="whitespace-pre-wrap">{question}</div>
      <div className="mt-3 text-xs text-gray-500">Answer:</div>
      <div className="whitespace-pre-wrap">{answer}</div>
    </div>
  )
}
