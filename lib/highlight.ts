// Simple regex-based syntax highlighter
export function highlight(code: string, lang: string): string {
  const escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  if (["js", "javascript", "ts", "typescript", "jsx", "tsx"].includes(lang)) {
    return escaped
      .replace(
        /\b(const|let|var|function|return|if|else|for|while|class|import|export|default|from|async|await|new|typeof|instanceof|extends|implements|interface|type|enum|void|null|undefined|true|false)\b/g,
        '<span class="tok-kw">$1</span>'
      )
      .replace(/([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/g, '<span class="tok-fn">$1</span>')
      .replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="tok-str">$&</span>')
      .replace(/\/\/.*/g, '<span class="tok-cm">$&</span>')
      .replace(/\b([A-Z][a-zA-Z0-9_]*)\b/g, '<span class="tok-ty">$1</span>')
      .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-nb">$1</span>');
  }

  if (["py", "python"].includes(lang)) {
    return escaped
      .replace(
        /\b(def|class|import|from|return|if|elif|else|for|while|in|not|and|or|True|False|None|async|await|with|as|try|except|finally|raise|pass|break|continue|lambda|yield)\b/g,
        '<span class="tok-kw">$1</span>'
      )
      .replace(/([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=\()/g, '<span class="tok-fn">$1</span>')
      .replace(/(["']{1,3})(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="tok-str">$&</span>')
      .replace(/#.*/g, '<span class="tok-cm">$&</span>')
      .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-nb">$1</span>');
  }

  if (["html", "xml"].includes(lang)) {
    return escaped
      .replace(/(&lt;\/?[a-zA-Z][a-zA-Z0-9-]*)/g, '<span class="tok-kw">$1</span>')
      .replace(/&gt;/g, '<span class="tok-kw">&gt;</span>')
      .replace(/([a-zA-Z-]+)=/g, '<span class="tok-fn">$1</span>=')
      .replace(/"[^"]*"/g, '<span class="tok-str">$&</span>')
      .replace(/&lt;!--[\s\S]*?--&gt;/g, '<span class="tok-cm">$&</span>');
  }

  if (["css", "scss"].includes(lang)) {
    return escaped
      .replace(/([.#]?[a-zA-Z][a-zA-Z0-9_-]*)\s*\{/g, '<span class="tok-fn">$1</span> {')
      .replace(/([a-zA-Z-]+)\s*:/g, '<span class="tok-kw">$1</span>:')
      .replace(/(["'])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="tok-str">$&</span>')
      .replace(/#[0-9a-fA-F]{3,8}\b/g, '<span class="tok-nb">$&</span>');
  }

  return escaped;
}

export function parseMarkdown(text: string): string {
  // Extract and replace code blocks first
  const codeBlocks: string[] = [];
  let result = text.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(
      `<CODE_BLOCK lang="${lang || "text"}" idx="${idx}">${code.trim()}</CODE_BLOCK>`
    );
    return `%%CODE_BLOCK_${idx}%%`;
  });

  // Inline formatting
  result = result
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br />");

  // Restore code blocks
  codeBlocks.forEach((block, idx) => {
    result = result.replace(`%%CODE_BLOCK_${idx}%%`, block);
  });

  return result;
}
