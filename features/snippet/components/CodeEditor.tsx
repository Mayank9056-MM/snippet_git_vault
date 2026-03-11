"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";
import Prism from "prismjs";

// Load language grammars you want to support
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";

import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-kotlin";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-json";

// ─── Map our language names → Prism grammar keys ────────────────────────────
const PRISM_LANGUAGE_MAP: Record<string, string> = {
  typescript: "typescript",
  javascript: "javascript",
  python:     "python",
  rust:       "rust",
  go:         "go",
  sql:        "sql",
  bash:       "bash",
  css:        "css",
  html:       "markup",
  java:       "java",
  php:        "php",
  ruby:       "ruby",
  swift:      "swift",
  kotlin:     "kotlin",
  "c#":       "csharp",
  csharp:     "csharp",
  "c++":      "cpp",
  cpp:        "cpp",
  c:          "c",
  yaml:       "yaml",
  json:       "json",
  markdown:   "markdown",
};

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  placeholder?: string;
  error?: string;
}

export function CodeEditor({
  value,
  onChange,
  language = "plaintext",
  placeholder = "// Paste your code here...",
  error,
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  // Holds the Prism-highlighted HTML string
  const [highlighted, setHighlighted] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  const lineCount = value ? value.split("\n").length : 1;

  // ── Re-highlight whenever value or language changes ──────────────────────
  useEffect(() => {
    const grammarKey = PRISM_LANGUAGE_MAP[language.toLowerCase()];
    const grammar = grammarKey ? Prism.languages[grammarKey] : null;

    if (grammar && value) {
      // Prism.highlight returns an HTML string with <span class="token ..."> wrappers
      const html = Prism.highlight(value, grammar, grammarKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHighlighted(html);
    } else {
      // Fallback: escape and show plain text
      setHighlighted(
        value
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
      );
    }
  }, [value, language]);

  // ── Sync scroll between textarea and highlight pre ───────────────────────
  const handleScroll = () => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Shared styles so the overlay pre and textarea stay pixel-perfect ─────
  const sharedStyle: React.CSSProperties = {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "0.875rem",   // text-sm
    lineHeight: "1.5rem",   // leading-6
    tabSize: 2,
    padding: "1rem",        // pt-4 pb-4 pr-4 (textarea already has pl handled by line numbers)
    margin: 0,
    whiteSpace: "pre",
    wordWrap: "normal" as const,
    overflowWrap: "normal" as const,
  };

  return (
    <>
      {/* Prism one-dark theme — injected once via a <style> tag */}
      <style>{`
        /* One-dark palette for Prism */
        .prism-editor code[class*="language-"],
        .prism-editor pre[class*="language-"] {
          color: #abb2bf; background: none;
        }
        .prism-editor .token.comment,
        .prism-editor .token.prolog,
        .prism-editor .token.doctype,
        .prism-editor .token.cdata      { color: #5c6370; font-style: italic; }
        .prism-editor .token.punctuation { color: #abb2bf; }
        .prism-editor .token.property,
        .prism-editor .token.tag,
        .prism-editor .token.boolean,
        .prism-editor .token.number,
        .prism-editor .token.constant,
        .prism-editor .token.symbol,
        .prism-editor .token.deleted    { color: #e06c75; }
        .prism-editor .token.selector,
        .prism-editor .token.attr-name,
        .prism-editor .token.string,
        .prism-editor .token.char,
        .prism-editor .token.builtin,
        .prism-editor .token.inserted   { color: #98c379; }
        .prism-editor .token.operator,
        .prism-editor .token.entity,
        .prism-editor .token.url,
        .language-css .prism-editor .token.string,
        .style .prism-editor .token.string { color: #56b6c2; }
        .prism-editor .token.atrule,
        .prism-editor .token.attr-value,
        .prism-editor .token.keyword    { color: #c678dd; }
        .prism-editor .token.function,
        .prism-editor .token.class-name { color: #61afef; }
        .prism-editor .token.regex,
        .prism-editor .token.important,
        .prism-editor .token.variable   { color: #e5c07b; }
      `}</style>

      <div
        className={`prism-editor rounded-xl overflow-hidden border ${
          error ? "border-red-400" : "border-gray-200"
        } shadow-sm`}
      >
        {/* Mac-style window chrome — UNCHANGED */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e1e2e] border-b border-white/5">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-500 font-mono">{language}</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              className="p-1.5 rounded-md text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors"
              title="Copy code"
            >
              {copied
                ? <Check className="w-3.5 h-3.5 text-emerald-400" />
                : <Copy className="w-3.5 h-3.5" />
              }
            </button>
          </div>
        </div>

        {/* Editor body */}
        <div className="relative flex bg-[#1a1a2e] min-h-[200px]">
          {/* Line numbers — UNCHANGED */}
          <div className="select-none pt-4 pb-4 pl-4 pr-3 text-right min-w-[44px] shrink-0 z-10">
            {Array.from({ length: Math.max(lineCount, 8) }).map((_, i) => (
              <div key={i} className="text-xs text-gray-600 font-mono leading-6">
                {i + 1}
              </div>
            ))}
          </div>

          {/* ── HIGHLIGHT LAYER (new) ────────────────────────────────────────
              Sits behind the textarea. Renders the Prism-highlighted HTML.
              overflow:hidden so it never shows its own scrollbar.           */}
          <pre
            ref={preRef}
            aria-hidden="true"
            className="absolute inset-0 left-[44px] pointer-events-none overflow-hidden"
            style={{ ...sharedStyle, color: "#abb2bf" }}
            dangerouslySetInnerHTML={{
              __html: highlighted
                // Prism doesn't add a trailing newline — we do to keep the
                // highlighted layer the same height as the textarea
                ? highlighted + "\n"
                : "",
            }}
          />

          {/* ── TEXTAREA (modified) ──────────────────────────────────────────
              color: transparent hides the native text so the highlight shows
              through. caretColor keeps the cursor visible while typing.
              onScroll keeps the pre overlay in sync when the user scrolls.  */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            placeholder={placeholder}
            spellCheck={false}
            style={{
              ...sharedStyle,
              color: value ? "transparent" : undefined,
              caretColor: "#abb2bf",
              resize: "none",
              background: "transparent",
              outline: "none",
            }}
            className="relative flex-1 w-full min-h-[200px] placeholder:text-gray-600 z-10"
            rows={Math.max(lineCount + 2, 10)}
          />
        </div>

        {/* Footer — UNCHANGED */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-[#1e1e2e] border-t border-white/5">
          <span className="text-xs text-gray-600 font-mono">
            {lineCount} line{lineCount !== 1 ? "s" : ""}
          </span>
          <span className="text-xs text-gray-600 font-mono">
            {value.length} chars
          </span>
        </div>
      </div>
    </>
  );
}