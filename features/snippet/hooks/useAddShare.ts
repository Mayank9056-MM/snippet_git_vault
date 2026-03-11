import { addSnippetShare } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useAddShare(snippetId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => addSnippetShare(snippetId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: snippetKeys.shares(snippetId),
      });
      toast.success("Snippet shared successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Share failed");
    },
  });
}
