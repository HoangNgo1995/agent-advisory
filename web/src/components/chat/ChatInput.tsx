"use client";

import {
  makeStyles,
  tokens,
  Button,
  Textarea,
} from "@fluentui/react-components";
import { Send24Regular } from "@fluentui/react-icons";
import { useState, type KeyboardEvent } from "react";

const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalXL}`,
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: tokens.colorNeutralBackground1,
    flexShrink: 0,
  },
  inputRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: tokens.spacingHorizontalS,
  },
  textarea: {
    flex: 1,
  },
  hint: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground3,
  },
});

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const styles = useStyles();
  const [value, setValue] = useState("");

  const handleSend = () => {
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputRow}>
        <Textarea
          className={styles.textarea}
          placeholder="Ask a question…"
          value={value}
          onChange={(_, data) => setValue(data.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={2}
          resize="vertical"
        />
        <Button
          appearance="primary"
          icon={<Send24Regular />}
          onClick={handleSend}
          disabled={!value.trim() || disabled}
        >
          Send
        </Button>
      </div>
      <span className={styles.hint}>
        Enter to send · Shift+Enter for new line
      </span>
    </div>
  );
}
