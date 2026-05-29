"use client";

import {
  makeStyles,
  mergeClasses,
  tokens,
  Text,
  Button,
  Divider,
} from "@fluentui/react-components";
import {
  Add24Regular,
  Globe24Regular,
  QuestionCircle24Regular,
  DataTrending24Regular,
  Building24Regular,
  News24Regular,
  DocumentText24Regular,
  Bookmark24Regular,
} from "@fluentui/react-icons";
import type { ChatMode, ChatModeConfig } from "@/types/chat";
import { CHAT_MODE_CONFIGS } from "@/types/chat";

const MODE_ICONS: Record<ChatMode, React.ElementType> = {
  "azure-product-qa": QuestionCircle24Regular,
  "fabric-advisor": DataTrending24Regular,
  "architecture-advisor": Building24Regular,
  "azure-news": News24Regular,
  "presales-proposal": DocumentText24Regular,
};

const useStyles = makeStyles({
  sidebar: {
    width: "260px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    borderRight: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: tokens.colorNeutralBackground2,
    padding: `${tokens.spacingVerticalM} 0`,
    overflowY: "auto",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    padding: `0 ${tokens.spacingHorizontalL}`,
    marginBottom: tokens.spacingVerticalM,
  },
  logoText: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase400,
    color: tokens.colorBrandForeground1,
  },
  newChatBtn: {
    marginLeft: tokens.spacingHorizontalS,
    marginRight: tokens.spacingHorizontalS,
    marginBottom: tokens.spacingVerticalXS,
    justifyContent: "flex-start",
  },
  sectionLabel: {
    display: "block",
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
    fontSize: tokens.fontSizeBase100,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground3,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  modeBtn: {
    marginLeft: tokens.spacingHorizontalS,
    marginRight: tokens.spacingHorizontalS,
    marginBottom: tokens.spacingVerticalXXS,
    justifyContent: "flex-start",
    fontWeight: tokens.fontWeightRegular,
  },
  modeBtnActive: {
    backgroundColor: tokens.colorBrandBackground2,
    ":hover": {
      backgroundColor: tokens.colorBrandBackground2Hover,
    },
    ":active": {
      backgroundColor: tokens.colorBrandBackground2Hover,
    },
  },
  savedSection: {
    marginTop: "auto",
    paddingTop: tokens.spacingVerticalM,
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  savedBtn: {
    marginLeft: tokens.spacingHorizontalS,
    marginRight: tokens.spacingHorizontalS,
    justifyContent: "flex-start",
    fontWeight: tokens.fontWeightRegular,
  },
});

interface SidebarProps {
  activeMode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
  onNewChat: () => void;
}

export function Sidebar({ activeMode, onModeChange, onNewChat }: SidebarProps) {
  const styles = useStyles();

  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>
        <Globe24Regular style={{ color: tokens.colorBrandForeground1 }} />
        <Text className={styles.logoText}>Azure Advisory</Text>
      </div>

      <Button
        appearance="secondary"
        icon={<Add24Regular />}
        className={styles.newChatBtn}
        onClick={onNewChat}
      >
        New Chat
      </Button>

      <Divider style={{ margin: `${tokens.spacingVerticalXS} 0` }} />

      <Text className={styles.sectionLabel}>Modes</Text>

      {CHAT_MODE_CONFIGS.map((cfg: ChatModeConfig) => {
        const Icon = MODE_ICONS[cfg.id];
        const isActive = activeMode === cfg.id;
        return (
          <Button
            key={cfg.id}
            appearance="subtle"
            icon={<Icon />}
            className={mergeClasses(
              styles.modeBtn,
              isActive && styles.modeBtnActive,
            )}
            onClick={() => onModeChange(cfg.id)}
            title={cfg.description}
          >
            {cfg.label}
          </Button>
        );
      })}

      <div className={styles.savedSection}>
        <Button
          appearance="subtle"
          icon={<Bookmark24Regular />}
          className={styles.savedBtn}
        >
          Saved Answers
        </Button>
      </div>
    </nav>
  );
}
