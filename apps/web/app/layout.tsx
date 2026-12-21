import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultAppearance } from "../../../assets/brand/appearance";
import "../../../assets/brand/globals.css";
import { RestoreAppearance } from "./restore-appearance";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_ORIGIN ?? "http://localhost:3000"),
  title: "Job Hunter",
  description: "AI Agent đi tìm việc thay cho bạn",
  icons: {
    icon: "/brand/favicon.svg",
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    images: [
      {
        url: "/brand/social-card.png",
        width: 1200,
        height: 630,
        alt: "Job Hunter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/social-card.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={defaultAppearance.language}
      data-palette={defaultAppearance.palette}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <RestoreAppearance />
        {children}
      </body>
    </html>
  );
}
