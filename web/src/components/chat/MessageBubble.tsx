"use client";

import {
  makeStyles,
  mergeClasses,
  tokens,
  Text,
  Button,
  Tooltip,
} from "@fluentui/react-components";
import {
  Person24Regular,
  Bot24Regular,
  Copy24Regular,
} from "@fluentui/react-icons";
import type { Message } from "@/types/chat";
import { Citations } from "./Citations";
import { SuggestedQuestions } from "./SuggestedQuestions";

const useStyles = makeStyles({
  wrapper: {
    display: "flex",
    flexDirection: "column",
    maxWidth: "78%",
    gap: tokens.spacingVerticalXXS,
  },
  wrapperUser: {
    alignSelf: "flex-end",
    alignItems: "flex-end",
  },
  wrapperAssistant: {
    alignSelf: "flex-start",
    alignItems: "flex-start",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground3,
    paddingLeft: tokens.spacingHorizontalXS,
    paddingRight: tokens.spacingHorizontalXS,
  },
  bubble: {
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    borderRadius: tokens.borderRadiusXLarge,
    lineHeight: tokens.lineHeightBase400,
    fontSize: tokens.fontSizeBase300,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  bubbleUser: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    borderBottomRightRadius: tokens.borderRadiusSmall,
  },
  bubbleAssistant: {
    backgroundColor: tokens.colorNeutralBackground3,
    color: tokens.colorNeutralForeground1,
    borderBottomLeftRadius: tokens.borderRadiusSmall,
  },
  actions: {
    display: "flex",
    gap: tokens.spacingHorizontalXXS,
    marginTop: tokens.spacingVerticalXXS,
  },
});

interface MessageBubbleProps {
  message: Message;
  onSuggestSelect: (q: string) => void;
}

export function MessageBubble({
  message,
  onSuggestSelect,
}: MessageBubbleProps) {
  const styles = useStyles();
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
  };

  const timeLabel = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={mergeClasses(
        styles.wrapper,
        isUser ? styles.wrapperUser : styles.wrapperAssistant,
      )}
    >
      <div className={styles.header}>
        {isUser ? (
          <Person24Regular style={{ width: "14px", height: "14px" }} />
        ) : (
          <Bot24Regular style={{ width: "14px", height: "14px" }} />
        )}
        <Text>{isUser ? "You" : "Azure Advisory Agent"}</Text>
        <Text>{timeLabel}</Text>
      </div>

      <div
        className={mergeClasses(
          styles.bubble,
          isUser ? styles.bubbleUser : styles.bubbleAssistant,
        )}
      >
        {message.content}
      </div>

      {!isUser && (
        <>
          <div className={styles.actions}>
            <Tooltip content="Copy to clipboard" relationship="label">
              <Button
                appearance="subtle"
                size="small"
                icon={<Copy24Regular />}
                onClick={handleCopy}
              />
            </Tooltip>
          </div>

          {message.citations && message.citations.length > 0 && (
            <Citations citations={message.citations} />
          )}

          {message.suggestedQuestions &&
            message.suggestedQuestions.length > 0 && (
              <SuggestedQuestions
                questions={message.suggestedQuestions}
                onSelect={onSuggestSelect}
              />
            )}
        </>
      )}
    </div>
  );
}
