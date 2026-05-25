"use client";
import { Message } from "@/lib/types";
import CodeBlock from "./CodeBlock";

interface MessageBubbleProps {
  message: Message;
}

function parseContent(content: string) {
  const parts: { type: "text" | "code"; content: string; lang?: string }[] = [];
  const codeRegex = /```(\w+)?\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = codeRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: "text", content: content.slice(lastIndex, match.index) });
    }
    parts.push({ type: "code", lang: match[1] || "text", content: match[2].trim() });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    parts.push({ type: "text", content: content.slice(lastIndex) });
  }

  return parts;
}

function formatText(text: string) {
  return text
    .replace(/`([^`]+)`/g, `<code style="color:var(--accent);font-family:var(--font-mono);font-size:12px;background:#1a1f2e;padding:1px 5px;border-radius:3px">$1</code>`)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br />");
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const parts = parseContent(message.content);

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        maxWidth: "100%",
        flexDirection: isUser ? "row-reverse" : "row",
        animation: "fadeUp 0.2s ease",
      }}
    >
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .inline-code {
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 12px;
          background: #1a1f2e;
          padding: 1px 5px;
          border-radius: 3px;
        }
      `}</style>

      {/* Avatar */}
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 7,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          fontWeight: 600,
          background: isUser ? "#1a1f2e" : "linear-gradient(135deg,#1e2748,#2d1f4e)",
          color: isUser ? "#60a5fa" : "var(--accent)",
          border: isUser ? "0.5px solid #1f2d44" : "0.5px solid #2d3560",
        }}
      >
        {isUser ? "U" : "✦"}
      </div>

      {/* Bubble */}
      <div
        style={{
          maxWidth: "82%",
          padding: "10px 13px",
          borderRadius: 10,
          fontSize: 13.5,
          lineHeight: 1.6,
          background: isUser ? "#1a1f32" : "#111318",
          border: `0.5px solid ${isUser ? "#252d4a" : "var(--border-subtle)"}`,
          color: "var(--text-secondary)",
        }}
      >
        {parts.map((part, i) =>
          part.type === "code" ? (
            <CodeBlock key={i} code={part.content} lang={part.lang || "text"} />
          ) : (
            <span
              key={i}
              dangerouslySetInnerHTML={{ __html: formatText(part.content) }}
            />
          )
        )}
      </div>
    </div>
  );
}
