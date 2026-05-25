import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { Mode, ReviewFocus, ExplainLevel, GenerateLang, GenerateStyle } from "@/lib/types";

const client = new OpenAI({
  apiKey: process.env.MIMO_API_KEY,
  baseURL: process.env.MIMO_BASE_URL || "https://api.xiaomimimo.com/v1",
});

const DEFAULT_MODEL = process.env.MIMO_MODEL || "MiMo-7B-RL";

function buildSystemPrompt(
  mode: Mode,
  options: {
    reviewFocus?: ReviewFocus;
    explainLevel?: ExplainLevel;
    generateLang?: GenerateLang;
    generateStyle?: GenerateStyle;
  }
): string {
  const base = `You are DevMind, a smart and efficient AI coding assistant. Use Indonesian language for explanations. For code, always use fenced code blocks with language tags \`\`\`lang\\n...\\n\`\`\`.`;

  switch (mode) {
    case "Review": {
      const focusMap: Record<ReviewFocus, string> = {
        all: "all aspects: bugs, security, performance, and code style",
        security: "ONLY security vulnerabilities: SQL injection, XSS, hardcoded secrets, auth bypass, etc",
        performance: "ONLY performance issues: algorithm complexity, memory leaks, N+1 queries, etc",
        style: "ONLY code quality: naming, structure, best practices, clean code principles",
        bugs: "ONLY potential bugs and logic errors",
      };
      return `${base}
Mode: Code Review — focus on ${focusMap[options.reviewFocus || "all"]}.
REQUIRED output format:
## 🔍 Review Summary
(1-2 sentence overview)

## ⚠️ Issues Found
(Each issue: **[SEVERITY: HIGH/MEDIUM/LOW]** Title — explanation + fix code if applicable)

## ✅ What's Good
(Positive aspects found)

## 💡 Recommendations
(Priority improvement suggestions)`;
    }

    case "Explain": {
      const levelMap: Record<ExplainLevel, string> = {
        beginner: "beginners — avoid jargon, use simple analogies, explain every step",
        intermediate: "intermediate developers — assume basic concepts known, focus on logic and patterns",
        expert: "experts — concise, use technical terminology, focus on trade-offs and edge cases",
      };
      return `${base}
Mode: Code Explainer — explain for ${levelMap[options.explainLevel || "intermediate"]}.
Structure:
1. **What this code does** (1-2 sentences)
2. **How it works** (step by step)
3. **Key concepts** to understand
4. **Usage example** if relevant`;
    }

    case "Generate": {
      const langLabel = options.generateLang || "typescript";
      const styleMap: Record<GenerateStyle, string> = {
        clean: "clean and minimal — only essential code, no excessive comments",
        production: "production-ready — with error handling, input validation, and edge cases",
        documented: "fully documented — JSDoc/docstrings, inline comments, and usage examples",
      };
      return `${base}
Mode: Code Generator — generate ${langLabel} code with ${styleMap[options.generateStyle || "clean"]} style.
REQUIRED:
- Provide ready-to-use code immediately
- Briefly explain what was generated and how to use it
- If external dependencies needed, mention how to install them`;
    }

    case "Debug":
      return `${base}
Mode: Debug — find and fix bugs.
Output format:
## 🐛 Bug Found
(Identify the main problem)

## 🔬 Root Cause
(Explain why it happens)

## ✅ Fixed Code
(Corrected code)

## 📝 Explanation
(Explain what was changed and why)`;

    case "Refactor":
      return `${base}
Mode: Refactor — improve code structure and quality without changing functionality.
Show before and after code, then explain each change made.`;

    default:
      return `${base}
Mode: Ask — answer coding questions concisely, clearly, and directly to the point.`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { messages, mode, options } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const systemPrompt = buildSystemPrompt(mode || "Ask", options || {});

    const response = await client.chat.completions.create({
      model: DEFAULT_MODEL,
      max_tokens: 2048,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
    });

    const content = response.choices[0]?.message?.content || "";

    return NextResponse.json({
      content,
      usage: response.usage,
      model: response.model,
    });
  } catch (error: unknown) {
    console.error("MiMo API error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
