"use client";

import { X } from "lucide-react";
import { useAllTags } from "../hooks/useAllTags";
import { useSnippetStore } from "../store/snippet-store";

export function TagFilterChips() {
  const { selectedTags, toggleTag, clearFilters } = useSnippetStore();
  const allTags = useAllTags();

  if (allTags.length === 0) return null;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-gray-400 font-medium shrink-0">Tags:</span>
      <div className="flex items-center gap-1.5 flex-wrap">
        {allTags.map((tag) => {
          const isSelected = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all
                ${isSelected
                  ? "bg-orange-500 border-orange-500 text-white shadow-sm shadow-orange-200"
                  : "bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-500"
                }`}
            >
              {tag}
            </button>
          );
        })}
        {selectedTags.length > 0 && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-2 py-1 rounded-full text-xs text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors border border-transparent"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}