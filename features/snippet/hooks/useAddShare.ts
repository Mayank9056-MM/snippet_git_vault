import { addSnippetShare, lookupProfileByEmail } from "@/lib/api/snippet";
import { snippetKeys } from "@/lib/constants/query-keys";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useAddShare(snippetId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    // Accept an email string — we resolve it to a UUID here
    mutationFn: async (email: string) => {
      const currentProfile = useAuthStore.getState().profile;

      // ── Guard: cannot share with yourself ──────────────────────────────
      if (
        currentProfile?.email &&
        email.toLowerCase().trim() === currentProfile.email.toLowerCase().trim()
      ) {
        throw new Error("You cannot share a snippet with yourself");
      }

      // ── Look up the recipient by email ─────────────────────────────────
      const recipient = await lookupProfileByEmail(email);

      if (!recipient) {
        throw new Error("No account found with that email");
      }

      // ── Now pass the UUID, not the email ───────────────────────────────
      return addSnippetShare(snippetId, recipient.id);
    },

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