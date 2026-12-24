"use client";

// Run during HTML parsing. Client-side navigation reads storage in the state initializer.
export function InitialSettingsScript({ source }: { source: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: source }}
    />
  );
}
