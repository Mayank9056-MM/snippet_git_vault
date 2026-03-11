"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Code2, Loader2, Mail, Lock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoginFormData } from "@/types/auth/auth.types";
import { useLogin } from "../hooks/useLogin";

interface FieldError {
  email?: string;
  password?: string;
}

function validate(data: LoginFormData): FieldError {
  const errors: FieldError = {};
  if (!data.email.trim()) {
    errors.email = "Email address is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.password) {
    errors.password = "Password is required";
  } else if (data.password.length < 8) {
    errors.password = "Password must be at least 8 characters long";
  }
  return errors;
}

export default function LoginForm() {
  const [form, setForm] = useState<LoginFormData>({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldError>({});
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useLogin();

  const handleChange =
    (field: keyof LoginFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    loginMutation.mutate(form);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col items-center justify-center px-4 py-10 sm:px-6">
      {/* Background glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(234,88,12,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[420px]">
        {/* Logo */}
        <div className="flex flex-col items-center mb-7">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-3 shadow-lg shadow-orange-500/30">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-white text-lg sm:text-xl font-bold tracking-tight">
            SnippetVault
          </span>
          <span className="text-zinc-500 text-xs sm:text-sm mt-1">
            Secure storage for your logic.
          </span>
        </div>

        {/* Card */}
        <div className="bg-[#1a1a1a] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <h1 className="text-white text-xl sm:text-2xl font-bold mb-1">
            Sign in to your account
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mb-6 sm:mb-7">
            Welcome back — your snippets are waiting.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-zinc-300 text-sm font-medium">
                Email address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  autoComplete="email"
                  className={`pl-9 bg-zinc-900 border text-white text-sm placeholder:text-zinc-600 rounded-lg h-11 focus-visible:ring-1 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-colors ${
                    errors.email
                      ? "border-red-500 focus-visible:ring-red-500 focus-visible:border-red-500"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="flex items-center gap-1.5 text-red-400 text-xs">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="password" className="text-zinc-300 text-sm font-medium">
                  Password
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-orange-400 hover:text-orange-300 text-xs font-medium transition-colors shrink-0"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  value={form.password}
                  onChange={handleChange("password")}
                  autoComplete="current-password"
                  className={`pl-9 pr-11 bg-zinc-900 border text-white text-sm placeholder:text-zinc-600 rounded-lg h-11 focus-visible:ring-1 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-colors ${
                    errors.password
                      ? "border-red-500 focus-visible:ring-red-500 focus-visible:border-red-500"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="flex items-center gap-1.5 text-red-400 text-xs">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Server error */}
            {loginMutation.isError && (
              <div className="flex items-start gap-2.5 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5 sm:px-4 sm:py-3">
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <p className="text-red-400 text-xs sm:text-sm">
                  {(loginMutation.error as Error)?.message ??
                    "Something went wrong. Please try again."}
                </p>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full h-11 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-orange-500/20 mt-1"
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in…
                </>
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-zinc-500 text-sm mt-5">
          New to SnippetVault?{" "}
          <Link
            href="/register"
            className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
          >
            Create an account
          </Link>
        </p>

        <p className="text-center text-zinc-700 text-xs mt-6">
          © 2026 SnippetVault. Built for developers.
        </p>
      </div>
    </div>
  );
}