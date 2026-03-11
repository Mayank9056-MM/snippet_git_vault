

import { login } from "@/lib/api/auth";
import { authKeys } from "@/lib/constants/query-keys";
import { LoginFormData } from "@/types/auth/auth.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginFormData) => login(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.profile });
      toast.success("Login Successfully");
      router.push("/dashboard");
    },
    onError: (error: Error) => {
      toast.error(
        error.message || "Something went wrong. Please try again later.",
      );
    },
  });
}
