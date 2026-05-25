"use client";
import { Mode, ReviewFocus, ExplainLevel, GenerateLang, GenerateStyle, ModeOptions } from "@/lib/types";

interface ModeOptionsProps {
  mode: Mode;
  options: ModeOptions;
  onChange: (opts: ModeOptions) => void;
}

const pill = (active: boolean) => ({
  padding: "3px 10px",
  borderRadius: 20,
  fontSize: 11,
  fontFamily: "var(--font-mono)" as const,
  cursor: "pointer" as const,
  border: `0.5px solid ${active ? "var(--accent)" : "var(--border-dim)"}`,
  background: active ? "var(--accent-dim)" : "transparent",
  color: active ? "var(--accent)" : "var(--text-muted)",
  transition: "all 0.15s",
  whiteSpace: "nowrap" as const,
});

export default function ModeOptionsPanel({ mode, options, onChange }: ModeOptionsProps) {
  if (mode === "Ask" || mode === "Refactor" || mode === "Debug") return null;

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "6px 20px",
      background: "var(--bg-elevated)",
      borderBottom: "0.5px solid var(--border-subtle)",
      overflowX: "auto",
      flexShrink: 0,
    }}>
      {mode === "Review" && (
        <>
          <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>focus:</span>
          {(["all","bugs","security","performance","style"] as ReviewFocus[]).map(f => (
            <button key={f} style={pill(options.reviewFocus === f || (!options.reviewFocus && f === "all"))}
              onClick={() => onChange({ ...options, reviewFocus: f })}>
              {f === "all" ? "🔍 all" : f === "bugs" ? "🐛 bugs" : f === "security" ? "🔒 security" : f === "performance" ? "⚡ performance" : "🎨 style"}
            </button>
          ))}
        </>
      )}

      {mode === "Explain" && (
        <>
          <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>level:</span>
          {(["beginner","intermediate","expert"] as ExplainLevel[]).map(l => (
            <button key={l} style={pill(options.explainLevel === l || (!options.explainLevel && l === "intermediate"))}
              onClick={() => onChange({ ...options, explainLevel: l })}>
              {l === "beginner" ? "🌱 beginner" : l === "intermediate" ? "🔧 intermediate" : "🚀 expert"}
            </button>
          ))}
        </>
      )}

      {mode === "Generate" && (
        <>
          <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>lang:</span>
          {(["typescript","javascript","python","go","rust","java","css","sql"] as GenerateLang[]).map(l => (
            <button key={l} style={pill(options.generateLang === l || (!options.generateLang && l === "typescript"))}
              onClick={() => onChange({ ...options, generateLang: l })}>
              {l}
            </button>
          ))}
          <span style={{ fontSize: 10, color: "var(--border-dim)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>|</span>
          <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", flexShrink: 0 }}>style:</span>
          {(["clean","production","documented"] as GenerateStyle[]).map(s => (
            <button key={s} style={pill(options.generateStyle === s || (!options.generateStyle && s === "clean"))}
              onClick={() => onChange({ ...options, generateStyle: s })}>
              {s === "clean" ? "✂️ clean" : s === "production" ? "🏭 production" : "📝 documented"}
            </button>
          ))}
        </>
      )}
    </div>
  );
}
