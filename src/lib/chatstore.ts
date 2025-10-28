import type { ChatMessage } from "../types";

const KEY = "adsb_chat_history_v1";

export function loadHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) as ChatMessage[] : [];
  } catch {
    return [];
  }
}

export function saveHistory(msgs: ChatMessage[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(msgs));
  } catch {}
}

export function clearHistory() {
  localStorage.removeItem(KEY);
}


// // import { create } from "zustand";
// // import { persist } from "zustand/middleware";
// // import { ChatSession, Message } from "../types";

// // type State = {
// //   sessions: ChatSession[];
// //   currentId: string | null;
// // };

// // type Actions = {
// //   newChat: () => void;
// //   selectChat: (id: string) => void;
// //   addMessage: (msg: Omit<Message, "id" | "ts">) => void;
// //   renameCurrent: (title: string) => void;
// //   clearAll: () => void;
// // };

// // function uid() {
// //   return Math.random().toString(36).slice(2, 10);
// // }

// // export const useChatStore = create<State & Actions>()(
// //   persist(
// //     (set, get) => ({
// //       sessions: [
// //         { id: "s1", title: "Session 1", messages: [] },
// //       ],
// //       currentId: "s1",

// //       newChat: () => {
// //         const id = uid();
// //         const s: ChatSession = { id, title: `Session ${get().sessions.length + 1}`, messages: [] };
// //         set({ sessions: [...get().sessions, s], currentId: id });
// //       },

// //       selectChat: (id) => set({ currentId: id }),

// //       addMessage: (msg) => {
// //         const { sessions, currentId } = get();
// //         if (!currentId) return;
// //         const withIds: Message = { ...msg, id: uid(), ts: Date.now() };
// //         const updated = sessions.map(s =>
// //           s.id === currentId ? { ...s, messages: [...s.messages, withIds] } : s
// //         );
// //         set({ sessions: updated });
// //       },

// //       renameCurrent: (title) => {
// //         const { sessions, currentId } = get();
// //         if (!currentId) return;
// //         const updated = sessions.map(s => (s.id === currentId ? { ...s, title } : s));
// //         set({ sessions: updated });
// //       },

// //       clearAll: () => set({ sessions: [], currentId: null }),
// //     }),
// //     { name: "adsb-chat-store" }
// //   )
// // );
// // src/lib/chatstore.ts
// import type { ChatMessage } from "../types";

// export type ChatSession = {
//   id: string;
//   title: string;
//   messages: ChatMessage[];
//   createdAt: number;
// };

// type StoreShape = {
//   currentId: string | null;
//   sessions: ChatSession[];
// };

// const KEY = "adsb-chat-sessions";

// function uid() {
//   return Math.random().toString(36).slice(2, 10);
// }

// function readStore(): StoreShape {
//   const raw = localStorage.getItem(KEY);
//   if (raw) return JSON.parse(raw);
//   // seed with one empty session
//   const first: ChatSession = {
//     id: uid(),
//     title: "Session 1",
//     messages: [],
//     createdAt: Date.now(),
//   };
//   const s: StoreShape = { currentId: first.id, sessions: [first] };
//   localStorage.setItem(KEY, JSON.stringify(s));
//   return s;
// }

// function writeStore(s: StoreShape) {
//   localStorage.setItem(KEY, JSON.stringify(s));
// }

// /** ========== Session APIs (used by App & Sidebar) ========== */
// export function listSessions(): ChatSession[] {
//   return readStore().sessions;
// }

// export function getCurrentSession(): ChatSession {
//   const s = readStore();
//   const cur = s.sessions.find(x => x.id === s.currentId) ?? s.sessions[0];
//   return cur;
// }

// export function setCurrentSession(id: string) {
//   const s = readStore();
//   if (s.sessions.some(x => x.id === id)) {
//     s.currentId = id;
//     writeStore(s);
//   }
// }

// export function createSession(): ChatSession {
//   const s = readStore();
//   const n: ChatSession = {
//     id: uid(),
//     title: `Session ${s.sessions.length + 1}`,
//     messages: [],
//     createdAt: Date.now(),
//   };
//   s.sessions.push(n);
//   s.currentId = n.id;
//   writeStore(s);
//   return n;
// }

// export function renameCurrent(title: string) {
//   const s = readStore();
//   const cur = s.sessions.find(x => x.id === s.currentId);
//   if (cur) {
//     cur.title = title || cur.title;
//     writeStore(s);
//   }
// }

// export function deleteSession(id: string) {
//   const s = readStore();
//   s.sessions = s.sessions.filter(x => x.id !== id);
//   if (!s.sessions.length) {
//     const n = createSession();
//     writeStore(readStore());
//     return n.id;
//   }
//   if (s.currentId === id) s.currentId = s.sessions[0].id;
//   writeStore(s);
//   return s.currentId!;
// }

// /** ========== Message APIs (compatible with your types) ========== */
// export function loadHistory(): ChatMessage[] {
//   return getCurrentSession().messages;
// }

// export function saveHistory(messages: ChatMessage[]) {
//   const s = readStore();
//   const cur = s.sessions.find(x => x.id === s.currentId);
//   if (cur) {
//     cur.messages = messages;
//     writeStore(s);
//   }
// }

// export function clearHistory() {
//   const s = readStore();
//   const cur = s.sessions.find(x => x.id === s.currentId);
//   if (cur) {
//     cur.messages = [];
//     writeStore(s);
//   }
// }


// import type { ChatMessage } from "../types";

// export type ChatSession = {
//   id: string;
//   title: string;
//   messages: ChatMessage[];
//   createdAt: number;
// };

// type StoreShape = {
//   currentId: string | null;
//   sessions: ChatSession[];
// };

// const KEY = "adsb-chat-sessions";

// function uid() {
//   return Math.random().toString(36).slice(2, 10);
// }

// function readStore(): StoreShape {
//   const raw = localStorage.getItem(KEY);
//   if (raw) return JSON.parse(raw);
//   const first: ChatSession = { id: uid(), title: "Session 1", messages: [], createdAt: Date.now() };
//   const s: StoreShape = { currentId: first.id, sessions: [first] };
//   localStorage.setItem(KEY, JSON.stringify(s));
//   return s;
// }

// function writeStore(s: StoreShape) {
//   localStorage.setItem(KEY, JSON.stringify(s));
// }

// export function listSessions(): ChatSession[] {
//   return readStore().sessions;
// }
// export function getCurrentSession(): ChatSession {
//   const s = readStore();
//   return s.sessions.find(x => x.id === s.currentId) ?? s.sessions[0];
// }
// export function setCurrentSession(id: string) {
//   const s = readStore();
//   if (s.sessions.some(x => x.id === id)) { s.currentId = id; writeStore(s); }
// }
// export function createSession(): ChatSession {
//   const s = readStore();
//   const n: ChatSession = { id: uid(), title: `Session ${s.sessions.length + 1}`, messages: [], createdAt: Date.now() };
//   s.sessions.push(n); s.currentId = n.id; writeStore(s); return n;
// }
// export function renameCurrent(title: string) {
//   const s = readStore(); const cur = s.sessions.find(x => x.id === s.currentId);
//   if (cur) { cur.title = title || cur.title; writeStore(s); }
// }
// export function deleteSession(id: string) {
//   const s = readStore();
//   s.sessions = s.sessions.filter(x => x.id !== id);
//   if (!s.sessions.length) { const n = createSession(); writeStore(readStore()); return n.id; }
//   if (s.currentId === id) s.currentId = s.sessions[0].id;
//   writeStore(s); return s.currentId!;
// }

// /* history helpers that your App.tsx already uses */
// export function loadHistory(): ChatMessage[] { return getCurrentSession().messages; }
// export function saveHistory(messages: ChatMessage[]) {
//   const s = readStore(); const cur = s.sessions.find(x => x.id === s.currentId);
//   if (cur) { cur.messages = messages; writeStore(s); }
// }
// export function clearHistory() {
//   const s = readStore(); const cur = s.sessions.find(x => x.id === s.currentId);
//   if (cur) { cur.messages = []; writeStore(s); }
// }
