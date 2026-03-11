"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import {
  Code2,
  Copy,
  Check,
  Globe,
  Calendar,
  User,
  Tag,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from "lucide-react";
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
import { usePublicSnippet } from "@/features/snippet/hooks/usePublicSnippet";

const PRISM_MAP: Record<string, string> = {
  typescript: "typescript",
  javascript: "javascript",
  python: "python",
  rust: "rust",
  go: "go",
  sql: "sql",
  bash: "bash",
  css: "css",
  html: "markup",
  java: "java",
  php: "php",
  ruby: "ruby",
  swift: "swift",
  kotlin: "kotlin",
  "c#": "csharp",
  csharp: "csharp",
  "c++": "cpp",
  cpp: "cpp",
  c: "c",
  yaml: "yaml",
  json: "json",
  markdown: "markdown",
};

const LANG_COLORS: Record<string, string> = {
  typescript: "#3178c6",
  javascript: "#f7df1e",
  python: "#3572A5",
  rust: "#dea584",
  go: "#00ADD8",
  sql: "#e38c00",
  bash: "#89e051",
  css: "#563d7c",
  html: "#e34c26",
  java: "#b07219",
  php: "#4F5D95",
  ruby: "#701516",
  swift: "#F05138",
  kotlin: "#A97BFF",
  "c#": "#178600",
  "c++": "#f34b7d",
  c: "#555555",
  yaml: "#cb171e",
  json: "#292929",
  markdown: "#083fa1",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [html, setHtml] = useState("");
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n");

  useEffect(() => {
    const key = PRISM_MAP[language.toLowerCase()];
    const grammar = key ? Prism.languages[key] : null;
    if (grammar) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHtml(Prism.highlight(code, grammar, key));
    } else {
      setHtml(
        code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
      );
    }
  }, [code, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <style>{`
        .pub-code .token.comment,.pub-code .token.prolog,.pub-code .token.doctype,
        .pub-code .token.cdata { color:#5c6370; font-style:italic; }
        .pub-code .token.punctuation { color:#abb2bf; }
        .pub-code .token.property,.pub-code .token.tag,.pub-code .token.boolean,
        .pub-code .token.number,.pub-code .token.constant,.pub-code .token.symbol,
        .pub-code .token.deleted { color:#e06c75; }
        .pub-code .token.selector,.pub-code .token.attr-name,.pub-code .token.string,
        .pub-code .token.char,.pub-code .token.builtin,
        .pub-code .token.inserted { color:#98c379; }
        .pub-code .token.operator,.pub-code .token.entity,
        .pub-code .token.url { color:#56b6c2; }
        .pub-code .token.atrule,.pub-code .token.attr-value,
        .pub-code .token.keyword { color:#c678dd; }
        .pub-code .token.function,.pub-code .token.class-name { color:#61afef; }
        .pub-code .token.regex,.pub-code .token.important,
        .pub-code .token.variable { color:#e5c07b; }
        .pub-code ::-webkit-scrollbar { height:4px; }
        .pub-code ::-webkit-scrollbar-track { background:transparent; }
        .pub-code ::-webkit-scrollbar-thumb { background:#3a3a5c; border-radius:2px; }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(16px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fade-up { animation: fadeUp 0.45s cubic-bezier(0.22,1,0.36,1) both; }
        .fade-up-1 { animation-delay:0.05s; }
        .fade-up-2 { animation-delay:0.14s; }
        .fade-up-3 { animation-delay:0.24s; }
      `}</style>

      <div className="pub-code rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-black/50">
        {/* Chrome */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#1e1e2e] border-b border-white/6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-xs text-gray-500 font-mono">{language}</span>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border
              ${
                copied
                  ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                  : "bg-white/6 hover:bg-white/12 text-gray-400 hover:text-white border-white/8"
              }`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy code
              </>
            )}
          </button>
        </div>

        {/* Code */}
        <div className="flex bg-[#1a1a2e] overflow-x-auto">
          <div className="select-none pt-5 pb-5 pl-5 pr-4 shrink-0 border-r border-white/5 text-right">
            {lines.map((_, i) => (
              <div
                key={i}
                className="text-xs text-gray-600 font-mono leading-6 tabular-nums"
              >
                {i + 1}
              </div>
            ))}
          </div>
          <pre
            className="flex-1 pt-5 pb-5 px-5 text-sm text-[#abb2bf] font-mono leading-6 min-w-0"
            style={{ margin: 0, background: "transparent", whiteSpace: "pre" }}
            dangerouslySetInnerHTML={{ __html: html ? html + "\n" : "" }}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-2 bg-[#1e1e2e] border-t border-white/6">
          <span className="text-xs text-gray-600 font-mono">
            {lines.length} line{lines.length !== 1 ? "s" : ""}
          </span>
          <span className="text-xs text-gray-600 font-mono">
            {code.length} chars
          </span>
        </div>
      </div>
    </>
  );
}

/**
 * PublicSnippetPage is a page that displays a public snippet.
 * It takes a Promise of an object with an 'id' property, which is used to fetch the public snippet.
 * The page displays the snippet's title, description, tags, language, code, and author.
 * If the snippet is not found, it will display a "Snippet not found" page.
 */
export default function PublicSnippetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: snippet, isLoading, isError } = usePublicSnippet(id);

  const langColor = snippet
    ? (LANG_COLORS[snippet.language?.toLowerCase()] ?? "#888")
    : "#888";

  const tags =
    snippet?.snippet_tags?.map(
      (st: { name?: string; tags?: { name?: string } }) =>
        st.tags?.name ?? st.name,
    ) ?? [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0d1a] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
      </div>
    );
  }

  if (isError || !snippet) {
    return (
      <div className="min-h-screen bg-[#0d0d1a] flex items-center justify-center px-4">
        <div className="text-center space-y-4 max-w-sm">
          <div className="w-14 h-14 rounded-2xl bg-gray-800 border border-white/8 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7 text-gray-500" />
          </div>
          <h1 className="text-lg font-bold text-white">Snippet not found</h1>
          <p className="text-sm text-gray-500">
            This snippet may be private or the link may be incorrect.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            Go to SnippetVault
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0d1a]">
      {/* Ambient glow blobs */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.06]"
          style={{ background: langColor }}
        />
        <div className="absolute top-1/2 -left-60 w-[500px] h-[500px] rounded-full bg-orange-500 blur-3xl opacity-[0.04]" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-white/6 bg-[#0d0d1a]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Code2 className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-white text-sm tracking-tight">
              SnippetVault
            </span>
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        {/* Header block */}
        <div className="fade-up fade-up-1 space-y-4">
          {/* Language + public badge */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border"
              style={{
                color: langColor,
                borderColor: langColor + "40",
                background: langColor + "12",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: langColor }}
              />
              {snippet.language.charAt(0).toUpperCase() +
                snippet.language.slice(1)}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Globe className="w-3 h-3" />
              Public
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            {snippet.title}
          </h1>

          {/* Description */}
          {snippet.description && (
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              {snippet.description}
            </p>
          )}

          {/* Author + date */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
            {snippet.profiles && (
              <span className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                  <User className="w-2.5 h-2.5 text-orange-400" />
                </div>
                <span className="text-gray-300 font-medium">
                  {snippet.profiles.display_name}
                </span>
                {snippet.profiles.username && (
                  <span className="text-gray-600">
                    @{snippet.profiles.username}
                  </span>
                )}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(snippet.created_at)}
            </span>
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-3.5 h-3.5 text-gray-600 shrink-0" />
              {tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-white/5 text-gray-400 rounded-full text-xs font-medium border border-white/8"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Code */}
        <div className="fade-up fade-up-2">
          <CodeBlock code={snippet.code} language={snippet.language} />
        </div>
      </main>
    </div>
  );
}
