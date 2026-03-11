import { useAuthStore } from "@/features/auth/store/auth-store";
import { updateSnippet } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { SnippetUpdate } from "@/types/snippet/snippet.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useUpdateSnippet() {
  const queryClient = useQueryClient();
  const profile = useAuthStore((s) => s.profile);
  const router = useRouter();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: SnippetUpdate }) =>
      updateSnippet(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: snippetKeys.all(profile!.id) });
      queryClient.invalidateQueries({ queryKey: snippetKeys.single(id) });
      toast.success("Snippet updated");
      router.back();
    },
    onError: (error: Error) => {
      toast.success(error.message || "Failed to update");
    },
  });
}
