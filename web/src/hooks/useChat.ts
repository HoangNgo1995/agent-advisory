"use client";

import { useState, useCallback, useRef } from "react";
import type { Message, ChatMode } from "@/types/chat";
import { sendMessage } from "@/lib/agentClient";

export function useChat(mode: ChatMode) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sessionId = useRef(crypto.randomUUID()).current;

  const send = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);
      setError(null);

      try {
        // snapshot history before new user message
        const history = messages.map((m) => ({
          role: m.role,
          content: m.content,
        }));
        const resp = await sendMessage({
          sessionId,
          mode,
          message: content.trim(),
          history,
        });

        const assistantMsg: Message = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: resp.content,
          timestamp: new Date(),
          citations: resp.citations,
          suggestedQuestions: resp.suggestedQuestions,
          confidence: resp.confidence,
          sources: resp.sources,
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [messages, mode, sessionId, isLoading],
  );

  const clear = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, send, clear, sessionId };
}
