"use client";

import { useState, useEffect } from "react";
import { Check, Copy, ChevronDown, ChevronUp } from "lucide-react";
import Prism from "prismjs";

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
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-swift";
import "prismjs/components/prism-go";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-markdown";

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

// Lines beyond this are collapsed behind "Show more"
const COLLAPSE_THRESHOLD = 40;

interface CodePreviewProps {
  code: string;
  language: string;
  showCopy?: boolean;
}

export function CodePreview({ code, language, showCopy = true }: CodePreviewProps) {
  const [highlighted, setHighlighted] = useState("");
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const lines = code ? code.split("\n") : [];
  const lineCount = lines.length;
  const isLong = lineCount > COLLAPSE_THRESHOLD;
  const visibleCode = isLong && !expanded
    ? lines.slice(0, COLLAPSE_THRESHOLD).join("\n")
    : code;

  useEffect(() => {
    const grammarKey = PRISM_LANGUAGE_MAP[language.toLowerCase()];
    const grammar = grammarKey ? Prism.languages[grammarKey] : null;

    if (grammar && visibleCode) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHighlighted(Prism.highlight(visibleCode, grammar, grammarKey));
    } else {
      setHighlighted(
        visibleCode
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
      );
    }
  }, [visibleCode, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const visibleLineCount = visibleCode.split("\n").length;

  return (
    <>
      <style>{`
        .prism-preview .token.comment,
        .prism-preview .token.prolog,
        .prism-preview .token.doctype,
        .prism-preview .token.cdata      { color: #5c6370; font-style: italic; }
        .prism-preview .token.punctuation { color: #abb2bf; }
        .prism-preview .token.property,
        .prism-preview .token.tag,
        .prism-preview .token.boolean,
        .prism-preview .token.number,
        .prism-preview .token.constant,
        .prism-preview .token.symbol,
        .prism-preview .token.deleted    { color: #e06c75; }
        .prism-preview .token.selector,
        .prism-preview .token.attr-name,
        .prism-preview .token.string,
        .prism-preview .token.char,
        .prism-preview .token.builtin,
        .prism-preview .token.inserted   { color: #98c379; }
        .prism-preview .token.operator,
        .prism-preview .token.entity,
        .prism-preview .token.url        { color: #56b6c2; }
        .prism-preview .token.atrule,
        .prism-preview .token.attr-value,
        .prism-preview .token.keyword    { color: #c678dd; }
        .prism-preview .token.function,
        .prism-preview .token.class-name { color: #61afef; }
        .prism-preview .token.regex,
        .prism-preview .token.important,
        .prism-preview .token.variable   { color: #e5c07b; }

        /* Hide scrollbars everywhere inside prism-preview */
        .prism-preview ::-webkit-scrollbar { display: none; }
        .prism-preview * {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>

      <div className="prism-preview rounded-xl overflow-hidden border border-white/5 shadow-sm">
        {/* Chrome bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e1e2e]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="text-xs text-gray-500 font-mono">{language}</span>
          {showCopy && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors
                bg-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200"
            >
              {copied ? (
                <><Check className="w-3 h-3 text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
              ) : (
                <><Copy className="w-3 h-3" /><span>Copy</span></>
              )}
            </button>
          )}
        </div>

        {/* Code body — horizontal scroll only, no vertical scrollbar */}
        <div className="flex bg-[#1a1a2e] overflow-x-auto overflow-y-visible"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
        >
          {/* Line numbers */}
          <div className="select-none pt-4 pb-4 pl-4 pr-3 text-right shrink-0 border-r border-white/5 sticky left-0 bg-[#1a1a2e] z-10">
            {Array.from({ length: visibleLineCount }).map((_, i) => (
              <div key={i} className="text-xs text-gray-600 font-mono leading-6">
                {i + 1}
              </div>
            ))}
          </div>

          {/* Highlighted code — full width, no height cap, no vertical scroll */}
          <pre
            className="flex-1 pt-4 pb-4 pr-6 pl-4 text-sm text-[#abb2bf] font-mono leading-6 min-w-0"
            style={{
              margin: 0,
              background: "transparent",
              whiteSpace: "pre",
              wordWrap: "normal",
              overflowX: "visible",
            }}
            dangerouslySetInnerHTML={{ __html: highlighted ? highlighted + "\n" : "" }}
          />
        </div>

        {/* Fade + expand for long files */}
        {isLong && (
          <div className="relative bg-[#1a1a2e]">
            {/* Gradient fade when collapsed */}
            {!expanded && (
              <div className="absolute -top-12 left-0 right-0 h-12 bg-gradient-to-b from-transparent to-[#1a1a2e] pointer-events-none" />
            )}
            <button
              onClick={() => setExpanded((v) => !v)}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs text-gray-500
                hover:text-gray-300 hover:bg-white/5 transition-colors border-t border-white/5"
            >
              {expanded ? (
                <><ChevronUp className="w-3.5 h-3.5" />Show less</>
              ) : (
                <><ChevronDown className="w-3.5 h-3.5" />Show {lineCount - COLLAPSE_THRESHOLD} more lines</>
              )}
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-[#1e1e2e] border-t border-white/5">
          <span className="text-xs text-gray-600 font-mono">
            {lineCount} line{lineCount !== 1 ? "s" : ""}
          </span>
          <span className="text-xs text-gray-600 font-mono">
            {code.length} chars
          </span>
        </div>
      </div>
    </>
  );
}