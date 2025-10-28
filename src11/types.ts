export type Message = { id: string; role: "user" | "bot"; text: string; ts: number };

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  ts: number;
};

export type Flight = {
  callsign: string;
  lat: number;
  lon: number;
  altitude: number; // feet
  speed?: number;   // knots
};
