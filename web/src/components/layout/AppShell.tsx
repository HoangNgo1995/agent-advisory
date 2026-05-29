"use client";

import { useState } from "react";
import { makeStyles, tokens } from "@fluentui/react-components";
import type { ChatMode, Message } from "@/types/chat";
import { useChat } from "@/hooks/useChat";
import { Sidebar } from "./Sidebar";
import { RightPanel } from "./RightPanel";
import { ChatHeader } from "../chat/ChatHeader";
import { MessageList } from "../chat/MessageList";
import { ChatInput } from "../chat/ChatInput";

const useStyles = makeStyles({
  root: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
  },
  content: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    minWidth: 0,
  },
  errorBar: {
    padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorStatusDangerBackground1,
    color: tokens.colorStatusDangerForeground1,
    fontSize: tokens.fontSizeBase200,
    flexShrink: 0,
  },
});

export function AppShell() {
  const styles = useStyles();
  const [mode, setMode] = useState<ChatMode>("azure-product-qa");
  const { messages, isLoading, error, send, clear } = useChat(mode);

  const lastAssistantMsg: Message | null =
    [...messages].reverse().find((m) => m.role === "assistant") ?? null;

  const handleModeChange = (newMode: ChatMode) => {
    setMode(newMode);
    clear();
  };

  return (
    <div className={styles.root}>
      <Sidebar
        activeMode={mode}
        onModeChange={handleModeChange}
        onNewChat={clear}
      />

      <div className={styles.content}>
        <ChatHeader mode={mode} />
        {error && <div className={styles.errorBar}>⚠ {error}</div>}
        <MessageList
          messages={messages}
          isLoading={isLoading}
          onSuggestSelect={send}
        />
        <ChatInput onSend={send} disabled={isLoading} />
      </div>

      <RightPanel activeMode={mode} lastMessage={lastAssistantMsg} />
    </div>
  );
}
