import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultAppearance } from "../../../assets/brand/appearance";
import "../../../assets/brand/globals.css";
import appleIcon from "../../web/public/brand/apple-touch-icon.png";
import favicon from "../../web/public/brand/favicon.svg";
import socialCard from "../../web/public/brand/social-card.png";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.OFFICIAL_ORIGIN ?? "http://localhost:3001"),
  title: "Job Hunter",
  description:
    "AI Agent tìm việc, soạn CV cho từng vị trí và nộp hồ sơ thay bạn sau khi bạn duyệt CV và nơi nhận.",
  alternates: { canonical: "/" },
  icons: { icon: favicon.src, apple: appleIcon.src },
  openGraph: {
    images: [
      {
        url: socialCard.src,
        width: socialCard.width,
        height: socialCard.height,
        alt: "Job Hunter",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: [socialCard.src] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={defaultAppearance.language}
      data-palette={defaultAppearance.palette}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
