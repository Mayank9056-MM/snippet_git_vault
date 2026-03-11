import { removeSnippetShare } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useRemoveShare(snippetId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (shareId: string) => removeSnippetShare(shareId),
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: snippetKeys.shares(snippetId),
      });
    },
    onError: (error: Error) => {
      toast.error("Remove failed");
    },
  });
}
