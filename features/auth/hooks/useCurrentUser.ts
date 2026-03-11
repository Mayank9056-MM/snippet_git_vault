import { getCurrentUser } from "@/lib/api/auth";
import { authKeys } from "@/lib/constants/query-keys";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.profile,
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
  });
}
