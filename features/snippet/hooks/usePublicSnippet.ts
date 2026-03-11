import { getPublicSnippet } from "@/lib/api/snippet";
import { useQuery } from "@tanstack/react-query";

export function usePublicSnippet(id: string | null) {
  return useQuery({
    queryKey: ["public-snippet", id ?? ""],
    queryFn: () => getPublicSnippet(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}