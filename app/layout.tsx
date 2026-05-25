import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevMind — AI Coding Assistant",
  description: "AI-powered coding assistant. Ask, explain, refactor, and debug with Claude.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
