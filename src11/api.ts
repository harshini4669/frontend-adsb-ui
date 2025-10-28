// export type AskResponse = { answer: string }

// const API_BASE = import.meta.env.VITE_API_BASE || '' // '' = use proxy

// export async function askBackend(query: string): Promise<AskResponse> {
//   const res = await fetch(`${API_BASE}/ask`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ query }),
//   })
//   if (!res.ok) throw new Error(`Server error: ${res.status}`)
//   return res.json()
// }

// src/api.ts
import type { Flight } from "./types";

export const API_BASE = "http://127.0.0.1:8000";

export async function askBackend(query: string): Promise<{ answer: string }> {
  const res = await fetch(`${API_BASE}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const data = await res.json();

  if (typeof data === "string") return { answer: data };
  if (typeof data.answer === "string") return { answer: data.answer };
  return { answer: JSON.stringify(data) };
}

export async function fetchFlights(): Promise<Flight[]> {
  const res = await fetch(`${API_BASE}/flights`);
  if (!res.ok) return [];
  return res.json();
}
