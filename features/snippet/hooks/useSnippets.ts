import { useAuthStore } from "@/features/auth/store/auth-store";
import { getSnippets } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { useQuery } from "@tanstack/react-query";

export function useSnippets() {
  const profile = useAuthStore((s) => s.profile);
  const userId = profile?.id ?? "";

  return useQuery({
    queryKey: snippetKeys.all(userId),
    queryFn: () => getSnippets(userId),
    enabled: !!userId,
    staleTime: 60 * 1000,
  });
}