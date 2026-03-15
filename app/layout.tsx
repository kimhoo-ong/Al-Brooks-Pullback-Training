import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Brooks Pullback Trainer",
  description: "100-case pullback practice app inspired by Al Brooks price action concepts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
