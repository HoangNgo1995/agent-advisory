import type { Metadata } from "next";
import { FluentProviderWrapper } from "@/components/providers/FluentProviderWrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azure Advisory Agent",
  description: "AI-powered advisory platform for Azure",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <FluentProviderWrapper>{children}</FluentProviderWrapper>
      </body>
    </html>
  );
}
