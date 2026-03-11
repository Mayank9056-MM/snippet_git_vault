"use client";

import { Copy, MoreVertical, Globe, Lock } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Snippet } from "@/types/snippet/snippet.types";
import { useSnippetStore } from "../store/snippet-store";
import { LanguageBadge, VisibilityBadge } from "./LanguageBadge";

interface SnippetCardProps {
  snippet: Snippet;
  onEdit: (snippet: Snippet) => void;
  onDelete: (snippet: Snippet) => void;
}

function getFirstLines(code: string, n: number): string {
  return code.split("\n").slice(0, n).join("\n");
}

export function SnippetCard({ snippet, onEdit, onDelete }: SnippetCardProps) {
  const { setActiveSnippetId, activeSnippetId } = useSnippetStore();
  const isActive = activeSnippetId === snippet.id;

  const tags = snippet.snippet_tags?.map((st) => st.tags.name) ?? [];
  const preview = getFirstLines(snippet.code, 3);

  return (
    <div
      onClick={() => setActiveSnippetId(snippet.id)}
      className={`group relative bg-white rounded-xl border cursor-pointer transition-all duration-150
        ${isActive
          ? "border-orange-400 shadow-md shadow-orange-100 ring-1 ring-orange-300"
          : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
        }`}
    >
      {/* Active indicator bar */}
      {isActive && (
        <div className="absolute left-0 top-4 bottom-4 w-0.5 bg-orange-500 rounded-r-full" />
      )}

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <LanguageBadge language={snippet.language} />
            <VisibilityBadge isPublic={snippet.is_public} />
          </div>

          {/* Actions menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 shrink-0"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36">
              <DropdownMenuItem
                onClick={(e) => { e.stopPropagation(); onEdit(snippet); }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={(e) => { e.stopPropagation(); onDelete(snippet); }}
                className="text-red-500 focus:text-red-500 focus:bg-red-50"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1 truncate pr-1">
          {snippet.title}
        </h3>

        {/* Description */}
        {snippet.description && (
          <p className="text-xs text-gray-500 mb-2.5 line-clamp-1">
            {snippet.description}
          </p>
        )}

        {/* Code preview */}
        <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5 mb-3 overflow-hidden">
          <pre className="text-xs text-gray-600 font-mono leading-relaxed line-clamp-3 whitespace-pre-wrap break-all">
            {preview}
          </pre>
        </div>

        {/* Footer: tags + copy icon */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium"
              >
                #{tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-xs text-gray-400">+{tags.length - 3}</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(snippet.code);
            }}
            className="p-1.5 rounded-md text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-colors opacity-0 group-hover:opacity-100 shrink-0"
            title="Copy code"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}