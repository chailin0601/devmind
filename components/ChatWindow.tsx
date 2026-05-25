"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { Mode, Message, ChatMessage, ModeOptions } from "@/lib/types";
import MessageBubble from "./MessageBubble";
import ModeSelector from "./ModeSelector";
import ModeOptionsPanel from "./ModeOptions";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: `Halo! Saya **DevMind** — asisten coding kamu.\n\nPilih mode di atas lalu mulai:\n- **Ask** — Tanya apa saja soal kode\n- **Explain** — Paste kode → pilih level penjelasan\n- **Review** — Paste kode → pilih fokus review (bug/security/performance/style)\n- **Generate** — Deskripsikan kode yang ingin dibuat → pilih bahasa & style\n- **Refactor** — Paste kode untuk diperbaiki strukturnya\n- **Debug** — Paste kode + error message`,
  timestamp: new Date(),
};

const PLACEHOLDER: Record<Mode, string> = {
  Ask:      "Tanya apa saja soal kode...",
  Explain:  "Paste kode untuk dijelaskan...",
  Review:   "Paste kode untuk di-review...",
  Generate: "Deskripsikan kode yang ingin dibuat, misal: 'pagination hook dengan React Query'",
  Refactor: "Paste kode untuk di-refactor...",
  Debug:    "Paste kode + error message...",
};

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<Mode>("Ask");
  const [modeOptions, setModeOptions] = useState<ModeOptions>({});
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Reset options when mode changes
  useEffect(() => { setModeOptions({}); }, [mode]);

  const autoResize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 150) + "px";
  };

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);

    const history: ChatMessage[] = messages
      .filter((m) => m.id !== "welcome")
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));
    history.push({ role: "user", content: text });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, mode, options: modeOptions }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");

      setMessages((prev) => [...prev, {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.content,
        timestamp: new Date(),
      }]);
    } catch (err) {
      setMessages((prev) => [...prev, {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `❌ Terjadi kesalahan: ${err instanceof Error ? err.message : "Unknown error"}`,
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages, mode, modeOptions]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const clearChat = () => setMessages([WELCOME_MESSAGE]);

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      height: "100vh", background: "var(--bg-base)",
      fontFamily: "var(--font-ui)",
    }}>
      {/* Header */}
      <div style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 20px",
        background: "var(--bg-surface)",
        borderBottom: "0.5px solid var(--border-subtle)",
        flexShrink: 0, gap: 12,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: "linear-gradient(135deg,#5b6af5,#8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, color: "#fff",
          }}>⌥</div>
          <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.3px" }}>
            DevMind
          </span>
        </div>

        <ModeSelector current={mode} onChange={setMode} />

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <button onClick={clearChat} title="Clear chat" style={{
            background: "transparent", border: "none",
            color: "var(--text-muted)", cursor: "pointer", fontSize: 13,
            padding: "4px 6px", borderRadius: 5, transition: "all 0.15s",
          }}>
            ↺ clear
          </button>
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            fontSize: 11, color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "var(--green)", display: "inline-block",
              animation: "pulse 2s ease-in-out infinite",
            }} />
            MiMo-7B-RL
          </div>
        </div>
      </div>

      {/* Mode Options Bar */}
      <ModeOptionsPanel mode={mode} options={modeOptions} onChange={setModeOptions} />

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: "20px", display: "flex",
        flexDirection: "column", gap: 16,
      }}>
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {loading && (
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 7, flexShrink: 0,
              background: "linear-gradient(135deg,#1e2748,#2d1f4e)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--accent)", border: "0.5px solid #2d3560",
            }}>✦</div>
            <div style={{
              padding: "10px 14px", borderRadius: 10,
              background: "var(--bg-surface)",
              border: "0.5px solid var(--border-subtle)",
              display: "flex", gap: 5, alignItems: "center",
            }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  width: 5, height: 5, borderRadius: "50%",
                  background: "var(--text-muted)", display: "inline-block",
                  animation: `blink 1.4s ease-in-out ${i * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "12px 20px",
        background: "var(--bg-surface)",
        borderTop: "0.5px solid var(--border-subtle)",
        flexShrink: 0,
      }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 8,
          background: "var(--bg-input)",
          border: "0.5px solid var(--border-dim)",
          borderRadius: 10, padding: "8px 12px",
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => { setInput(e.target.value); autoResize(); }}
            onKeyDown={handleKeyDown}
            placeholder={PLACEHOLDER[mode]}
            rows={1}
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "var(--text-primary)", fontFamily: "var(--font-ui)",
              fontSize: 13.5, resize: "none", lineHeight: 1.5,
              minHeight: 20, maxHeight: 150,
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            aria-label="Kirim"
            style={{
              width: 30, height: 30, borderRadius: 7,
              background: input.trim() && !loading ? "var(--accent-dim)" : "#1a1d26",
              border: "none",
              cursor: input.trim() && !loading ? "pointer" : "not-allowed",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: input.trim() && !loading ? "var(--accent)" : "var(--text-muted)",
              fontSize: 15, flexShrink: 0, transition: "all 0.15s",
            }}
          >↑</button>
        </div>
        <p style={{
          marginTop: 7, fontSize: 11, color: "var(--text-muted)",
          fontFamily: "var(--font-mono)", textAlign: "center",
        }}>
          Enter untuk kirim · Shift+Enter baris baru
        </p>
      </div>

      <style>{`
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        @keyframes blink { 0%,80%,100% { opacity:0.3; transform:scale(1); } 40% { opacity:1; transform:scale(1.2); } }
      `}</style>
    </div>
  );
}
