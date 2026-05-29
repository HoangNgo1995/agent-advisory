"use client";

import { makeStyles, tokens, Text } from "@fluentui/react-components";
import { Link24Regular } from "@fluentui/react-icons";
import type { Citation } from "@/types/chat";

const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXXS,
    marginTop: tokens.spacingVerticalS,
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXXS,
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground3,
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    gap: tokens.spacingHorizontalXS,
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXXS,
    padding: `2px ${tokens.spacingHorizontalS}`,
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorBrandForeground1,
    textDecoration: "none",
    cursor: "pointer",
    ":hover": {
      backgroundColor: tokens.colorNeutralBackground3Hover,
      textDecoration: "underline",
    },
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    fontSize: "10px",
    fontWeight: tokens.fontWeightBold,
    flexShrink: 0,
  },
});

interface CitationsProps {
  citations: Citation[];
}

export function Citations({ citations }: CitationsProps) {
  const styles = useStyles();
  if (!citations.length) return null;

  return (
    <div className={styles.container}>
      <span className={styles.label}>
        <Link24Regular style={{ width: "14px", height: "14px" }} />
        <Text>References</Text>
      </span>
      <div className={styles.list}>
        {citations.map((c, i) => (
          <a
            key={c.id}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.item}
            title={c.excerpt ?? c.title}
          >
            <span className={styles.badge}>{i + 1}</span>
            {c.title}
          </a>
        ))}
      </div>
    </div>
  );
}
