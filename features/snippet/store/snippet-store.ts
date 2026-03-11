import { create } from "zustand";

interface SnippetStore {
  // Detail panel
  activeSnippetId: string | null;
  setActiveSnippetId: (id: string | null) => void;

  // Share menu
  isShareMenuOpen: boolean;
  setShareMenuOpen: (open: boolean) => void;

  // Search & filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  selectedTags: string[];
  toggleTag: (tag: string) => void;
  clearTags: () => void;
  clearFilters: () => void;
}

export const useSnippetStore = create<SnippetStore>((set) => ({
  activeSnippetId: null,
  setActiveSnippetId: (id) => set({ activeSnippetId: id }),

  isShareMenuOpen: false,
  setShareMenuOpen: (open) => set({ isShareMenuOpen: open }),

  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  selectedTags: [],
  toggleTag: (tag) =>
    set((state) => ({
      selectedTags: state.selectedTags.includes(tag)
        ? state.selectedTags.filter((t) => t !== tag)
        : [...state.selectedTags, tag],
    })),
  clearTags: () => set({ selectedTags: [] }),
  clearFilters: () => set({ searchQuery: "", selectedTags: [] }),
}));