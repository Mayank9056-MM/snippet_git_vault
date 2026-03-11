import { useMemo } from "react";
import { useSnippets } from "./useSnippets";

export function useAllTags(): string[] {
  const { data: snippets = [] } = useSnippets();
  return useMemo(() => {
    const tags = new Set<string>();
    snippets.forEach((s) =>
      s.snippet_tags?.forEach((st) => tags.add(st.tags.name))
    );
    return Array.from(tags).sort();
  }, [snippets]);
}