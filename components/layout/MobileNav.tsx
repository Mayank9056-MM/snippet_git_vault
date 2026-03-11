"use client";

import { Home, Search, Plus, Bookmark, Settings } from "lucide-react";

interface MobileNavProps {
  onNewSnippet: () => void;
}

export function MobileBottomNav({ onNewSnippet }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 sm:hidden">
      <div className="flex items-center justify-around h-14 px-2">
        <button className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-orange-500">
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">Vault</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-gray-400 hover:text-gray-600 transition-colors">
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium">Search</span>
        </button>
        {/* Centre add button */}
        <button
          onClick={onNewSnippet}
          className="flex flex-col items-center gap-0.5 -mt-5 px-3"
        >
          <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-300">
            <Plus className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
        </button>
        <button className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-gray-400 hover:text-gray-600 transition-colors">
          <Bookmark className="w-5 h-5" />
          <span className="text-[10px] font-medium">Saved</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-gray-400 hover:text-gray-600 transition-colors">
          <Settings className="w-5 h-5" />
          <span className="text-[10px] font-medium">Settings</span>
        </button>
      </div>
    </nav>
  );
}