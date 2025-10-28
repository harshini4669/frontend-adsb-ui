// import { useChatStore } from "../lib/chatstore";

// export default function Sidebar() {
//   const { sessions, currentId, newChat, selectChat } = useChatStore();

//   return (
//     <div className="w-64 h-screen bg-zinc-900 text-zinc-100 flex flex-col p-3">
//       <button
//         onClick={newChat}
//         className="mb-3 bg-blue-600 hover:bg-blue-700 py-2 px-3 rounded-xl"
//       >
//         + New Chat
//       </button>

//       <div className="flex-1 overflow-y-auto space-y-1">
//         {sessions.map((s) => (
//           <button
//             key={s.id}
//             onClick={() => selectChat(s.id)}
//             className={`w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 ${
//               s.id === currentId ? "bg-zinc-800" : ""
//             }`}
//             title={s.title}
//           >
//             {s.title}
//           </button>
//         ))}
//       </div>

//       <div className="text-xs text-zinc-400 pt-2 border-t border-zinc-800">
//         ADS-B Dashboard
//       </div>
//     </div>
//   );
// }

// // // // src/components/Sidebar.tsx
// // // import {
// // //   createSession,
// // //   listSessions,
// // //   getCurrentSession,
// // //   setCurrentSession,
// // //   deleteSession,
// // //   renameCurrent,
// // // } from "../lib/chatstore";
// // // import { useEffect, useState } from "react";

// // // export default function Sidebar() {
// // //   const [sessions, setSessions] = useState(listSessions());
// // //   const [currentId, setCurId] = useState(getCurrentSession().id);

// // //   function refresh() {
// // //     setSessions(listSessions());
// // //     setCurId(getCurrentSession().id);
// // //   }

// // //   useEffect(() => {
// // //     // lightweight “sync” after actions
// // //     refresh();
// // //   }, []);

// // //   return (
// // //     <div className="w-64 h-screen bg-zinc-900 text-zinc-100 flex flex-col p-3">
// // //       <button
// // //         onClick={() => { createSession(); refresh(); }}
// // //         className="mb-3 bg-blue-600 hover:bg-blue-700 py-2 px-3 rounded-xl"
// // //       >
// // //         + New Chat
// // //       </button>

// // //       <div className="flex-1 overflow-y-auto space-y-1">
// // //         {sessions.map(s => (
// // //           <div key={s.id} className={`group flex items-center gap-2`}>
// // //             <button
// // //               onClick={() => { setCurrentSession(s.id); refresh(); }}
// // //               className={`flex-1 text-left px-3 py-2 rounded-lg hover:bg-zinc-800 ${
// // //                 s.id === currentId ? "bg-zinc-800" : ""
// // //               }`}
// // //               title={s.title}
// // //             >
// // //               {s.title}
// // //             </button>
// // //             {s.id === currentId && (
// // //               <button
// // //                 className="text-xs text-zinc-400 hover:text-red-300"
// // //                 onClick={() => { const next = deleteSession(s.id); setCurrentSession(next); refresh(); }}
// // //                 title="Delete session"
// // //               >
// // //                 ✕
// // //               </button>
// // //             )}
// // //           </div>
// // //         ))}
// // //       </div>

// // //       <div className="mt-3 flex items-center gap-2">
// // //         <input
// // //           placeholder="Rename current…"
// // //           className="flex-1 px-2 py-1 rounded bg-zinc-800 outline-none"
// // //           onKeyDown={e => {
// // //             if (e.key === "Enter") {
// // //               const v = (e.target as HTMLInputElement).value.trim();
// // //               if (v) { renameCurrent(v); (e.target as HTMLInputElement).value = ""; refresh(); }
// // //             }
// // //           }}
// // //         />
// // //       </div>

// // //       <div className="text-xs text-zinc-400 pt-2 border-t border-zinc-800 mt-3">
// // //         ADS-B Dashboard
// // //       </div>
// // //     </div>
// // //   );
// // // }



// // import { useEffect, useState } from "react";
// // import {
// //   listSessions, getCurrentSession, setCurrentSession,
// //   createSession, deleteSession, renameCurrent
// // } from "../lib/chatstore";

// // export default function Sidebar() {
// //   const [sessions, setSessions] = useState(listSessions());
// //   const [currentId, setCurId] = useState(getCurrentSession().id);

// //   function refresh() {
// //     setSessions(listSessions());
// //     setCurId(getCurrentSession().id);
// //   }

// //   useEffect(() => { refresh(); }, []);

// //   return (
// //     <div className="w-64 h-screen bg-zinc-900 text-zinc-100 flex flex-col p-3">
// //       <button
// //         onClick={() => { createSession(); refresh(); }}
// //         className="mb-3 bg-blue-600 hover:bg-blue-700 py-2 px-3 rounded-xl"
// //       >
// //         + New Chat
// //       </button>

// //       <div className="flex-1 overflow-y-auto space-y-1">
// //         {sessions.map(s => (
// //           <div key={s.id} className="group flex items-center gap-2">
// //             <button
// //               onClick={() => { setCurrentSession(s.id); refresh(); }}
// //               className={`flex-1 text-left px-3 py-2 rounded-lg hover:bg-zinc-800 ${s.id === currentId ? "bg-zinc-800" : ""}`}
// //               title={s.title}
// //             >
// //               {s.title}
// //             </button>
// //             {s.id === currentId && (
// //               <button
// //                 className="text-xs text-zinc-400 hover:text-red-300"
// //                 onClick={() => { const next = deleteSession(s.id); setCurrentSession(next); refresh(); }}
// //                 title="Delete session"
// //               >
// //                 ✕
// //               </button>
// //             )}
// //           </div>
// //         ))}
// //       </div>

// //       <div className="mt-3 flex items-center gap-2">
// //         <input
// //           placeholder="Rename current…"
// //           className="flex-1 px-2 py-1 rounded bg-zinc-800 outline-none"
// //           onKeyDown={e => {
// //             if (e.key === "Enter") {
// //               const v = (e.target as HTMLInputElement).value.trim();
// //               if (v) { renameCurrent(v); (e.target as HTMLInputElement).value = ""; refresh(); }
// //             }
// //           }}
// //         />
// //       </div>

// //       <div className="text-xs text-zinc-400 pt-2 border-t border-zinc-800 mt-3">ADS-B Dashboard</div>
// //     </div>
// //   );
// // }



// // // src/components/Sidebar.tsx
// // import { useEffect, useState } from "react";
// // import {
// //   listSessions, getCurrentSession, setCurrentSession,
// //   createSession, deleteSession, renameCurrent
// // } from "../lib/chatstore";

// // export default function Sidebar() {
// //   const [sessions, setSessions] = useState(listSessions());
// //   const [currentId, setCurId] = useState(getCurrentSession().id);

// //   function refresh() {
// //     setSessions(listSessions());
// //     setCurId(getCurrentSession().id);
// //   }

// //   useEffect(() => { refresh(); }, []);

// //   return (
// //     <div className="w-64 h-screen bg-zinc-900 text-zinc-100 flex flex-col p-3">
// //       <button
// //         onClick={() => { createSession(); refresh(); }}
// //         className="mb-3 bg-blue-600 hover:bg-blue-700 py-2 px-3 rounded-xl"
// //       >
// //         + New Chat
// //       </button>

// //       <div className="flex-1 overflow-y-auto space-y-1">
// //         {sessions.map(s => (
// //           <div key={s.id} className="group flex items-center gap-2">
// //             <button
// //               onClick={() => { setCurrentSession(s.id); refresh(); }}
// //               className={`flex-1 text-left px-3 py-2 rounded-lg hover:bg-zinc-800 ${s.id === currentId ? "bg-zinc-800" : ""}`}
// //               title={s.title}
// //             >
// //               {s.title}
// //             </button>
// //             {s.id === currentId && (
// //               <button
// //                 className="text-xs text-zinc-400 hover:text-red-300"
// //                 onClick={() => { const next = deleteSession(s.id); setCurrentSession(next); refresh(); }}
// //                 title="Delete session"
// //               >
// //                 ✕
// //               </button>
// //             )}
// //           </div>
// //         ))}
// //       </div>

// //       <div className="mt-3 flex items-center gap-2">
// //         <input
// //           placeholder="Rename current…"
// //           className="flex-1 px-2 py-1 rounded bg-zinc-800 outline-none"
// //           onKeyDown={e => {
// //             if (e.key === "Enter") {
// //               const v = (e.target as HTMLInputElement).value.trim();
// //               if (v) { renameCurrent(v); (e.target as HTMLInputElement).value = ""; refresh(); }
// //             }
// //           }}
// //         />
// //       </div>

// //       <div className="text-xs text-zinc-400 pt-2 border-t border-zinc-800 mt-3">
// //         ADS-B Dashboard
// //       </div>
// //     </div>
// //   );
// // }
