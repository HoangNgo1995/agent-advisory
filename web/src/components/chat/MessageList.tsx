"use client";

import { makeStyles, tokens, Text, Spinner } from "@fluentui/react-components";
import { useEffect, useRef } from "react";
import type { Message } from "@/types/chat";
import { MessageBubble } from "./MessageBubble";

const useStyles = makeStyles({
  container: {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalXL}`,
    gap: tokens.spacingVerticalL,
  },
  emptyState: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: tokens.spacingVerticalM,
    padding: tokens.spacingVerticalXXXL,
  },
  emptyTitle: {
    fontSize: tokens.fontSizeBase600,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground2,
  },
  emptySubtitle: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground3,
    textAlign: "center",
    maxWidth: "420px",
    lineHeight: tokens.lineHeightBase400,
  },
  thinkingRow: {
    display: "flex",
    alignSelf: "flex-start",
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusXLarge,
    borderBottomLeftRadius: tokens.borderRadiusSmall,
  },
});

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  onSuggestSelect: (q: string) => void;
}

export function MessageList({
  messages,
  isLoading,
  onSuggestSelect,
}: MessageListProps) {
  const styles = useStyles();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className={styles.emptyState}>
        <Text block className={styles.emptyTitle}>
          How can I help you today?
        </Text>
        <Text block className={styles.emptySubtitle}>
          Select a mode from the sidebar and ask anything about Azure products,
          architecture patterns, Microsoft Fabric, or let me draft a presales
          proposal.
        </Text>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          message={msg}
          onSuggestSelect={onSuggestSelect}
        />
      ))}

      {isLoading && (
        <div className={styles.thinkingRow}>
          <Spinner
            size="extra-small"
            label="Azure Advisory Agent is thinking…"
            labelPosition="after"
          />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
