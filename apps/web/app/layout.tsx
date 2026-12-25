import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  defaultAppearance,
  initialAppearanceScript,
} from "../../../assets/brand/appearance";
import "./globals.css";
import { RestoreAppearance } from "./restore-appearance";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_ORIGIN ?? "http://localhost:3000"),
  title: { default: "Job Hunter", template: "%s | Job Hunter" },
  description: "Tạo CV theo từng vị trí ứng tuyển",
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
      data-palette-mode={defaultAppearance.paletteMode}
      data-density={defaultAppearance.density}
      data-icon-set={defaultAppearance.iconSet}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: initialAppearanceScript() }}
        />
      </head>
      <body className="bg-background font-sans font-normal text-foreground antialiased">
        <RestoreAppearance />
        {children}
      </body>
    </html>
  );
}
