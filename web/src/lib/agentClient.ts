import type { ChatMode, Citation } from "@/types/chat";

export interface AgentRequest {
  sessionId: string;
  mode: ChatMode;
  message: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface AgentResponse {
  content: string;
  citations?: Citation[];
  suggestedQuestions?: string[];
  confidence?: number;
  sources?: string[];
}

export async function sendMessage(req: AgentRequest): Promise<AgentResponse> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Agent error ${res.status}: ${text}`);
  }

  return res.json() as Promise<AgentResponse>;
}
