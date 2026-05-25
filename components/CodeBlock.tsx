"use client";
import { useState } from "react";
import { highlight } from "@/lib/highlight";

interface CodeBlockProps {
  code: string;
  lang: string;
}

export default function CodeBlock({ code, lang }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlighted = highlight(code, lang.toLowerCase());

  return (
    <div
      style={{
        margin: "8px 0",
        borderRadius: 7,
        overflow: "hidden",
        border: "0.5px solid #1f2535",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 12px",
          background: "#0a0c12",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--text-muted)",
        }}
      >
        <span style={{ color: "var(--accent)" }}>{lang || "code"}</span>
        <button
          onClick={handleCopy}
          style={{
            background: "transparent",
            border: "none",
            color: copied ? "var(--green)" : "var(--text-muted)",
            fontSize: 11,
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 6px",
            borderRadius: 4,
            transition: "all 0.15s",
          }}
        >
          {copied ? "✓ copied" : "⎘ copy"}
        </button>
      </div>
      <pre
        style={{
          padding: 12,
          background: "#0d0f16",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          lineHeight: 1.7,
          overflowX: "auto",
          margin: 0,
          whiteSpace: "pre",
        }}
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
    </div>
  );
}
