
import { getSnippetShares } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { useQuery } from "@tanstack/react-query";

export function useSnippetShares(snippetId: string | null) {
  return useQuery({
    queryKey: snippetKeys.shares(snippetId ?? ""),
    queryFn: () => getSnippetShares(snippetId!),
    enabled: !!snippetId,
  });
}