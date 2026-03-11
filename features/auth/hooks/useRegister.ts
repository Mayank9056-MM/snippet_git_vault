import { signUp } from "@/lib/api/auth";
import { authKeys } from "@/lib/constants/query-keys";
import { SignUpFormData } from "@/types/auth/auth.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useSignUp() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SignUpFormData) => signUp(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.profile });
      toast.success("Your account has been created successfully.");
      router.push("/login");
    },
    onError: (error: Error) => {
      console.log(error, "error in useSignup");
      if (error.message.toLowerCase().includes("security purposes")) {
        toast.error("Please wait a few seconds before trying again.");
        return;
      }
      toast.error(
        error.message || "Something went wrong. Please try again later.",
      );
    },
  });
}
