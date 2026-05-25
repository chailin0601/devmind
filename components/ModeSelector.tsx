"use client";
import { Mode } from "@/lib/types";

const MODES: { id: Mode; label: string; desc: string }[] = [
  { id: "Ask",      label: "Ask",      desc: "Tanya apa saja soal kode" },
  { id: "Explain",  label: "Explain",  desc: "Jelaskan kode ini" },
  { id: "Review",   label: "Review",   desc: "Review bug, security, performance" },
  { id: "Generate", label: "Generate", desc: "Generate kode dari deskripsi" },
  { id: "Refactor", label: "Refactor", desc: "Perbaiki struktur kode" },
  { id: "Debug",    label: "Debug",    desc: "Temukan dan perbaiki bug" },
];

interface ModeSelectorProps {
  current: Mode;
  onChange: (mode: Mode) => void;
}

export default function ModeSelector({ current, onChange }: ModeSelectorProps) {
  return (
    <div style={{
      display: "flex", gap: 3,
      background: "var(--bg-base)",
      borderRadius: 8, padding: 3,
      border: "0.5px solid var(--border-subtle)",
    }}>
      {MODES.map((m) => (
        <button
          key={m.id}
          title={m.desc}
          onClick={() => onChange(m.id)}
          style={{
            padding: "4px 9px",
            borderRadius: 5,
            fontSize: 11,
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
            color: current === m.id ? "var(--accent)" : "var(--text-muted)",
            background: current === m.id ? "var(--bg-elevated)" : "transparent",
            border: "none",
            transition: "all 0.15s",
            fontWeight: 500,
            letterSpacing: "0.01em",
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
