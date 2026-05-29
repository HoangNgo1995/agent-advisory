"use client";

import { FluentProvider, webLightTheme } from "@fluentui/react-components";

export function FluentProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FluentProvider theme={webLightTheme} style={{ height: "100%" }}>
      {children}
    </FluentProvider>
  );
}
