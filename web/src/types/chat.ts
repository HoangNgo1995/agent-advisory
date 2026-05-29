export type ChatMode =
  | "azure-product-qa"
  | "fabric-advisor"
  | "architecture-advisor"
  | "azure-news"
  | "presales-proposal";

export interface Citation {
  id: string;
  title: string;
  url: string;
  excerpt?: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  citations?: Citation[];
  suggestedQuestions?: string[];
  confidence?: number;
  sources?: string[];
}

export interface ChatModeConfig {
  id: ChatMode;
  label: string;
  description: string;
}

export const CHAT_MODE_CONFIGS: ChatModeConfig[] = [
  {
    id: "azure-product-qa",
    label: "Azure Product Q&A",
    description: "Ask questions about Azure products and services",
  },
  {
    id: "fabric-advisor",
    label: "Microsoft Fabric Advisor",
    description: "Guidance on Microsoft Fabric architecture and usage",
  },
  {
    id: "architecture-advisor",
    label: "Architecture Advisor",
    description: "Cloud architecture recommendations and best practices",
  },
  {
    id: "azure-news",
    label: "Azure News",
    description: "Latest updates and announcements from Azure",
  },
  {
    id: "presales-proposal",
    label: "Presales Proposal",
    description: "Generate presales proposals and content",
  },
];

export const MODE_LABELS: Record<ChatMode, string> = {
  "azure-product-qa": "Azure Product Q&A",
  "fabric-advisor": "Microsoft Fabric Advisor",
  "architecture-advisor": "Architecture Advisor",
  "azure-news": "Azure News",
  "presales-proposal": "Presales Proposal",
};
