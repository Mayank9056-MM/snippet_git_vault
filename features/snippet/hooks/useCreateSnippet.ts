import { useAuthStore } from "@/features/auth/store/auth-store";
import { createSnippet } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { SnippetInsert } from "@/types/snippet/snippet.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useCreateSnippet() {
  const queryClient = useQueryClient();
  const profile = useAuthStore((s) => s.profile);
  const router = useRouter();

  return useMutation({
    mutationFn: (data: Omit<SnippetInsert, "user_id">) => {
      if (!profile) throw new Error("User not authenticated");

      return createSnippet({ ...data, user_id: profile!.id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: snippetKeys.all(profile!.id),
      });

      toast.success("Snippet created");
      localStorage.removeItem("snippet_draft");
      router.back();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to create");
    },
  });
}
