"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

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

  const lineCount = value ? value.split("\n").length : 1;

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-xl overflow-hidden border ${error ? "border-red-400" : "border-gray-200"} shadow-sm`}>
      {/* Mac-style window chrome */}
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
        {/* Line numbers */}
        <div className="select-none pt-4 pb-4 pl-4 pr-3 text-right min-w-[44px]">
          {Array.from({ length: Math.max(lineCount, 8) }).map((_, i) => (
            <div key={i} className="text-xs text-gray-600 font-mono leading-6">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
          className="flex-1 resize-none bg-transparent text-sm text-gray-200 font-mono leading-6
            pt-4 pb-4 pr-4 outline-none placeholder:text-gray-600 w-full min-h-[200px]"
          style={{ tabSize: 2 }}
          rows={Math.max(lineCount + 2, 10)}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-[#1e1e2e] border-t border-white/5">
        <span className="text-xs text-gray-600 font-mono">
          {lineCount} line{lineCount !== 1 ? "s" : ""}
        </span>
        <span className="text-xs text-gray-600 font-mono">
          {value.length} chars
        </span>
      </div>
    </div>
  );
}