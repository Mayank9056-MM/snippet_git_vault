"use client";

import { Code2, Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSnippetStore } from "../store/snippet-store";

interface EmptyStateProps {
  type: "no-snippets" | "no-results";
  onNewSnippet?: () => void;
}

export function EmptyState({ type, onNewSnippet }: EmptyStateProps) {
  const clearFilters = useSnippetStore((s) => s.clearFilters);

  if (type === "no-results") {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
          <SearchX className="w-5 h-5 text-gray-400" />
        </div>
        <h3 className="font-semibold text-gray-800 mb-1">No snippets found</h3>
        <p className="text-sm text-gray-500 max-w-xs mb-5">
          No snippets match your current search or filter. Try adjusting them.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="text-orange-500 border-orange-200 hover:bg-orange-50 hover:border-orange-300"
        >
          Clear filters
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mb-4">
        <Code2 className="w-6 h-6 text-orange-400" />
      </div>
      <h3 className="font-semibold text-gray-800 mb-1">No snippets yet</h3>
      <p className="text-sm text-gray-500 max-w-xs mb-5">
        Save your first code snippet and it&apos;ll show up here. Keep it organised and reusable.
      </p>
      {onNewSnippet && (
        <Button
          onClick={onNewSnippet}
          size="sm"
          className="bg-orange-500 hover:bg-orange-600 text-white gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
          New Snippet
        </Button>
      )}
    </div>
  );
}