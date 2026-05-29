"use client";

import {
  makeStyles,
  tokens,
  Text,
  Button,
  Divider,
  Badge,
  ProgressBar,
} from "@fluentui/react-components";
import {
  DocumentArrowDown24Regular,
  Code24Regular,
} from "@fluentui/react-icons";
import type { Message, ChatMode } from "@/types/chat";
import { MODE_LABELS } from "@/types/chat";

const useStyles = makeStyles({
  panel: {
    width: "280px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    borderLeft: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: tokens.colorNeutralBackground2,
    padding: tokens.spacingHorizontalM,
    overflowY: "auto",
    gap: tokens.spacingVerticalM,
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  sectionTitle: {
    display: "block",
    fontSize: tokens.fontSizeBase100,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground3,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: tokens.spacingVerticalXXS,
  },
  modeTag: {
    display: "inline-block",
    padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalS}`,
    backgroundColor: tokens.colorBrandBackground2,
    borderRadius: tokens.borderRadiusMedium,
    color: tokens.colorBrandForeground1,
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightSemibold,
  },
  sourceItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: tokens.spacingHorizontalXS,
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
  },
  sourceBullet: {
    color: tokens.colorBrandForeground1,
    flexShrink: 0,
    fontWeight: tokens.fontWeightBold,
  },
  confidenceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: tokens.spacingVerticalXS,
  },
  confidenceValue: {
    fontSize: tokens.fontSizeBase300,
    fontWeight: tokens.fontWeightSemibold,
  },
  exportRow: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  emptyState: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    fontStyle: "italic",
  },
});

interface RightPanelProps {
  activeMode: ChatMode;
  lastMessage: Message | null;
}

export function RightPanel({ activeMode, lastMessage }: RightPanelProps) {
  const styles = useStyles();

  const confidence = lastMessage?.confidence ?? null;
  const sources = lastMessage?.sources ?? [];

  const handleExportMarkdown = () => {
    if (!lastMessage) return;
    const blob = new Blob([lastMessage.content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "answer.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportWord = () => {
    // TODO: integrate with a Word export library (e.g. docx)
    alert("Export to Word – coming soon");
  };

  return (
    <aside className={styles.panel}>
      {/* Mode */}
      <div className={styles.section}>
        <Text className={styles.sectionTitle}>Selected Mode</Text>
        <span className={styles.modeTag}>{MODE_LABELS[activeMode]}</span>
      </div>

      <Divider />

      {/* Sources */}
      <div className={styles.section}>
        <Text className={styles.sectionTitle}>Sources Used</Text>
        {sources.length === 0 ? (
          <Text className={styles.emptyState}>No sources yet</Text>
        ) : (
          sources.map((src, i) => (
            <div key={i} className={styles.sourceItem}>
              <span className={styles.sourceBullet}>·</span>
              <Text>{src}</Text>
            </div>
          ))
        )}
      </div>

      <Divider />

      {/* Confidence */}
      <div className={styles.section}>
        <Text className={styles.sectionTitle}>Confidence</Text>
        {confidence === null ? (
          <Text className={styles.emptyState}>N/A</Text>
        ) : (
          <>
            <div className={styles.confidenceRow}>
              <Text className={styles.confidenceValue}>
                {Math.round(confidence * 100)}%
              </Text>
              <Badge
                appearance="filled"
                color={
                  confidence >= 0.8
                    ? "success"
                    : confidence >= 0.5
                      ? "warning"
                      : "danger"
                }
              >
                {confidence >= 0.8
                  ? "High"
                  : confidence >= 0.5
                    ? "Medium"
                    : "Low"}
              </Badge>
            </div>
            <ProgressBar value={confidence} />
          </>
        )}
      </div>

      <Divider />

      {/* Export */}
      <div className={styles.section}>
        <Text className={styles.sectionTitle}>Export</Text>
        <div className={styles.exportRow}>
          <Button
            appearance="outline"
            icon={<DocumentArrowDown24Regular />}
            onClick={handleExportWord}
            disabled={!lastMessage}
          >
            Export to Word
          </Button>
          <Button
            appearance="outline"
            icon={<Code24Regular />}
            onClick={handleExportMarkdown}
            disabled={!lastMessage}
          >
            Export to Markdown
          </Button>
        </div>
      </div>
    </aside>
  );
}
