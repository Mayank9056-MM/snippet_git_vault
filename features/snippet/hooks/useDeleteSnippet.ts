import { useAuthStore } from "@/features/auth/store/auth-store";
import { deleteSnippet } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { Snippet } from "@/types/snippet/snippet.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useDeleteSnippet() {
  const queryClient = useQueryClient();
  const profile = useAuthStore((s) => s.profile);

  return useMutation({
    mutationFn: (id: string) => deleteSnippet(id),
    onMutate: async (id) => {
      const key = snippetKeys.all(profile!.id);
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Snippet[]>(key);
      queryClient.setQueryData<Snippet[]>(
        key,
        (old) => old?.filter((s) => s.id !== id) ?? [],
      );
      return { previous };
    },
    onError: (error: Error, _id, context) => {
      queryClient.setQueryData(snippetKeys.all(profile!.id), context?.previous);
      toast.error(error.message || "Failed to delete");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: snippetKeys.all(profile!.id) });
    },
  });
}
