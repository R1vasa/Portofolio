import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — Portofolio`,
  description: `${site.role} — portofolio, pengalaman, dan kontak.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
