
import { getSnippet } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { useQuery } from "@tanstack/react-query";

export function useSnippet(id: string | null) {
  return useQuery({
    queryKey: snippetKeys.single(id ?? ""),
    queryFn: () => getSnippet(id!),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
}