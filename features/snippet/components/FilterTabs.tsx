"use client";

import { Snippet } from "@/types/snippet/snippet.types";


export type DashboardTab = "all" | "recent" | "starred" | "private";

interface FilterTabsProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  snippets: Snippet[];
}

const TABS: { id: DashboardTab; label: string }[] = [
  { id: "all", label: "All Snippets" },
  { id: "recent", label: "Recent" },
  { id: "starred", label: "Starred" },
  { id: "private", label: "Private" },
];

export function FilterTabs({ activeTab, onTabChange, snippets }: FilterTabsProps) {
  const counts: Record<DashboardTab, number> = {
    all: snippets.length,
    recent: snippets.slice(0, 10).length,
    starred: 0, // extend with a `is_starred` field if added
    private: snippets.filter((s) => !s.is_public).length,
  };

  return (
    <div className="flex items-center gap-0 border-b border-gray-200">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap
              ${isActive
                ? "text-orange-500"
                : "text-gray-500 hover:text-gray-800"
              }`}
          >
            {tab.label}
            {counts[tab.id] > 0 && tab.id !== "recent" && (
              <span
                className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs font-semibold
                  ${isActive
                    ? "bg-orange-100 text-orange-600"
                    : "bg-gray-100 text-gray-500"
                  }`}
              >
                {counts[tab.id]}
              </span>
            )}
            {/* Active underline */}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-t-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}