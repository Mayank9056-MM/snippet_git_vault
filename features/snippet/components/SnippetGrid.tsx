"use client";

import { useMemo } from "react";
import { DashboardTab } from "./FilterTabs";
import { SnippetGridSkeleton } from "./SnippetSkeleton";
import { SnippetCard } from "./SnippetCard";
import { EmptyState } from "./EmptyState";
import { Snippet } from "@/types/snippet/snippet.types";

interface SnippetGridProps {
  snippets: Snippet[];
  isLoading: boolean;
  activeTab: DashboardTab;
  onNewSnippet: () => void;
  onEdit: (snippet: Snippet) => void;
  onDelete: (snippet: Snippet) => void;
  hasFilters: boolean;
}

function applyTab(snippets: Snippet[], tab: DashboardTab): Snippet[] {
  switch (tab) {
    case "recent":
      // Last 10 by updated_at
      return [...snippets]
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 10);
    case "private":
      return snippets.filter((s) => !s.is_public);
    case "starred":
      return []; // extend with is_starred if added
    default:
      return snippets;
  }
}

export function SnippetGrid({
  snippets,
  isLoading,
  activeTab,
  onNewSnippet,
  onEdit,
  onDelete,
  hasFilters,
}: SnippetGridProps) {
  const displayed = useMemo(() => applyTab(snippets, activeTab), [snippets, activeTab]);

  if (isLoading) return <SnippetGridSkeleton />;

  if (displayed.length === 0) {
    return (
      <EmptyState
        type={hasFilters ? "no-results" : "no-snippets"}
        onNewSnippet={onNewSnippet}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {displayed.map((snippet) => (
        <SnippetCard
          key={snippet.id}
          snippet={snippet}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}