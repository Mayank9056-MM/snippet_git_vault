"use client";

import { Snippet } from "@/types/snippet/snippet.types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSnippets } from "@/features/snippet/hooks/useSnippets";
import { useFilteredSnippets } from "@/features/snippet/hooks/useFilteredSnippets";
import { useSnippetStore } from "@/features/snippet/store/snippet-store";
import { DashboardNavbar } from "@/components/layout/Navbar";
import { TagFilterChips } from "@/features/snippet/components/TagFilter";
import { SnippetGrid } from "@/features/snippet/components/SnippetGrid";
import { DeleteConfirmDialog } from "@/features/snippet/components/DeleteConfirm";
import { SnippetDetailPanel } from "@/features/snippet/components/SnippetDetailPanel";
import { MobileBottomNav } from "@/components/layout/MobileNav";
import { DashboardTab, FilterTabs } from "@/features/snippet/components/FilterTabs";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("all");
  const [snippetToDelete, setSnippetToDelete] = useState<Snippet | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const router = useRouter();

  // All snippets (for tab counts)
  const { data: allSnippets = [] } = useSnippets();
  // Filtered snippets (search + tag filtered)
  const { data: filteredSnippets, isLoading } = useFilteredSnippets();

  const { searchQuery, selectedTags } = useSnippetStore();
  const hasFilters = !!searchQuery.trim() || selectedTags.length > 0;

  const handleNewSnippet = () => {
    router.push("/snippets/new");
  };

  const handleEdit = (snippet: Snippet) => {
    router.push(`/snippets/${snippet.id}/edit`);
  };

  const handleDelete = (snippet: Snippet) => {
    setSnippetToDelete(snippet);
    setIsDeleteOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top navbar */}
      <DashboardNavbar onNewSnippet={handleNewSnippet} />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-8">
        {/* Tabs + tag filters */}
        <div className="bg-white border-x border-gray-200 -mx-4 sm:-mx-6 px-4 sm:px-6">
          <FilterTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            snippets={allSnippets}
          />
        </div>

        {/* Tag chips */}
        <div className="mt-4 mb-3">
          <TagFilterChips />
        </div>

        {/* Stats row */}
        {!isLoading && allSnippets.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-gray-400">
              {hasFilters
                ? `${filteredSnippets.length} of ${allSnippets.length} snippets`
                : `${allSnippets.length} snippet${allSnippets.length !== 1 ? "s" : ""}`}
            </p>
          </div>
        )}

        {/* Grid */}
        <SnippetGrid
          snippets={filteredSnippets}
          isLoading={isLoading}
          activeTab={activeTab}
          onNewSnippet={handleNewSnippet}
          onEdit={handleEdit}
          onDelete={handleDelete}
          hasFilters={hasFilters}
        />
      </main>

      {/* ── Snippet detail Sheet panel ───────────────────────────────────── */}
      {/* Reads activeSnippetId from Zustand — no props needed */}
      <SnippetDetailPanel />

      {/* Delete confirmation (from card 3-dot menu) */}
      <DeleteConfirmDialog
        snippet={snippetToDelete}
        open={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setSnippetToDelete(null);
        }}
      />

      {/* Mobile bottom nav */}
      <MobileBottomNav onNewSnippet={handleNewSnippet} />
    </div>
  );
}