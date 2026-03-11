import { useMemo } from "react";
import { useSnippetStore } from "../store/snippet-store";
import { useSnippets } from "./useSnippets";

export function useFilteredSnippets() {
  const { data: snippets = [], ...rest } = useSnippets();
  const searchQuery = useSnippetStore((s) => s.searchQuery);
  const selectedTags = useSnippetStore((s) => s.selectedTags);

  const filtered = useMemo(() => {
    let result = snippets;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.language.toLowerCase().includes(q) ||
          s.description?.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q)
      );
    }

    if (selectedTags.length > 0) {
      result = result.filter((s) =>
        selectedTags.every((tag) =>
          s.snippet_tags?.some((st) => st.tags.name === tag)
        )
      );
    }

    return result;
  }, [snippets, searchQuery, selectedTags]);

  return { data: filtered, ...rest };
}