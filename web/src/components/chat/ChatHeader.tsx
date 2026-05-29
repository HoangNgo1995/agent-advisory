"use client";

import { makeStyles, tokens, Text, Badge } from "@fluentui/react-components";
import { Bot24Regular } from "@fluentui/react-icons";
import type { ChatMode } from "@/types/chat";
import { MODE_LABELS } from "@/types/chat";

const useStyles = makeStyles({
  header: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalM,
    padding: `0 ${tokens.spacingHorizontalXL}`,
    height: "56px",
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    flexShrink: 0,
    backgroundColor: tokens.colorNeutralBackground1,
  },
  title: {
    flex: 1,
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
  },
});

interface ChatHeaderProps {
  mode: ChatMode;
}

export function ChatHeader({ mode }: ChatHeaderProps) {
  const styles = useStyles();
  return (
    <div className={styles.header}>
      <Bot24Regular style={{ color: tokens.colorBrandForeground1 }} />
      <Text className={styles.title}>{MODE_LABELS[mode]}</Text>
      <Badge appearance="filled" color="brand">
        Azure AI Agent
      </Badge>
    </div>
  );
}
