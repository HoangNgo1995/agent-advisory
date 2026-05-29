import { NextRequest, NextResponse } from "next/server";
import type { AgentRequest, AgentResponse } from "@/lib/agentClient";

/**
 * POST /api/chat
 *
 * MVP stub — replace the body with your real agent invocation.
 * For the full solution, integrate:
 *   - agent/src/index.ts  → LLM orchestration (LangChain, Semantic Kernel, etc.)
 *   - mcp/src/index.ts    → MCP tool calls
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = (await request.json()) as AgentRequest;

    // ── TODO: replace with real agent call ──────────────────────────────────
    const response: AgentResponse = {
      content: `[MVP Stub — mode: ${body.mode}]\n\nYou asked: "${body.message}"\n\nConnect your agent logic in src/app/api/chat/route.ts to return a real answer.`,
      citations: [
        {
          id: "1",
          title: "Azure Documentation",
          url: "https://learn.microsoft.com/azure",
          excerpt: "Official Microsoft Azure documentation",
        },
      ],
      suggestedQuestions: [
        "Tell me more about pricing for this service",
        "What are the best practices?",
        "How does this compare to alternatives?",
      ],
      confidence: 0.85,
      sources: ["Azure Docs", "Microsoft Learn"],
    };
    // ────────────────────────────────────────────────────────────────────────

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
