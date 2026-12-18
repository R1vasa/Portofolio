import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — Portfolio`,
  description: `${site.role} — portfolio, experience, and contact.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
