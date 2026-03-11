"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, AlertCircle, FileCode2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { Snippet } from "@/types/snippet/snippet.types";
import { useCreateSnippet } from "../hooks/useCreateSnippet";
import { useUpdateSnippet } from "../hooks/useUpdateSnippet";
import { CodeEditor } from "./CodeEditor";
import { TagsInput } from "./TagsInput";
import { useSnippet } from "../hooks/useSnippet";

// ─── Language list ─────────────────────────────────────────────────────────
const LANGUAGES = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Rust",
  "Go",
  "SQL",
  "Bash",
  "CSS",
  "HTML",
  "Java",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "C#",
  "C++",
  "C",
  "YAML",
  "JSON",
  "Markdown",
] as const;

// ─── Form types ────────────────────────────────────────────────────────────
interface SnippetFormData {
  title: string;
  language: string;
  code: string;
  description: string;
  tags: string[];
  is_public: boolean;
}

interface FieldErrors {
  title?: string;
  language?: string;
  code?: string;
}

function validate(data: SnippetFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.title.trim()) errors.title = "Snippet title is required";
  if (!data.language) errors.language = "Please select a language";
  if (!data.code.trim()) errors.code = "Code cannot be empty";
  return errors;
}

// ─── Props ─────────────────────────────────────────────────────────────────
interface SnippetFormPageProps {
  /** Pass existing snippet to switch to edit mode */
  // snippet?: Snippet;
  snippetId: string;
}

// ─── Component ─────────────────────────────────────────────────────────────
export default function SnippetFormPage({ snippetId }: SnippetFormPageProps) {
  const router = useRouter();

  const { data: snippet, isLoading } = useSnippet(snippetId!);

  const isEdit = !!snippet;

  const [form, setForm] = useState<SnippetFormData>({
    title: snippet?.title ?? "",
    language: snippet?.language ?? "",
    code: snippet?.code ?? "",
    description: snippet?.description ?? "",
    tags: snippet?.snippet_tags?.map((st) => st.tags.name) ?? [],
    is_public: snippet?.is_public ?? false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isDraft, setIsDraft] = useState(false);

  const createMutation = useCreateSnippet(() => router.push("/dashboard"));
  const updateMutation = useUpdateSnippet(() => router.push("/dashboard"));
  const isPending = createMutation.isPending || updateMutation.isPending;

  // Auto-save draft to localStorage
  useEffect(() => {
    if (!isEdit && form.title) {
      localStorage.setItem("snippet_draft", JSON.stringify(form));
      setIsDraft(true);
    }
  }, [form, isEdit]);

  // Restore draft on mount
  useEffect(() => {
    if (isEdit) return;
    const draft = localStorage.getItem("snippet_draft");
    if (draft) {
      try {
        setForm(JSON.parse(draft));
        setIsDraft(true);
      } catch {}
    }
  }, [isEdit]);

  const set = <K extends keyof SnippetFormData>(
    field: K,
    value: SnippetFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const payload = {
      title: form.title.trim(),
      language: form.language.toLowerCase(),
      code: form.code,
      description: form.description.trim() || undefined,
      is_public: form.is_public,
    };

    if (isEdit) {
      updateMutation.mutate({ id: snippet.id, updates: payload });
    } else {
      const profile = useAuthStore.getState().profile;

      if (!profile) {
        toast.error("User not authenticated");
        return;
      }
      createMutation.mutate(payload);
      localStorage.removeItem("snippet_draft");
    }
  };

  const handleCancel = () => {
    router.back();
  };

  const clearDraft = () => {
    localStorage.removeItem("snippet_draft");
    setForm({
      title: "",
      language: "",
      code: "",
      description: "",
      tags: [],
      is_public: false,
    });
    setIsDraft(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Header ── */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleCancel}
              className="p-1.5 -ml-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-orange-500" />
              <h1 className="font-semibold text-gray-900 text-sm">
                {isEdit ? "Edit Snippet" : "Create Snippet"}
              </h1>
            </div>
          </div>

          {/* Draft badge */}
          {isDraft && !isEdit && (
            <button
              onClick={clearDraft}
              className="text-xs text-orange-500 font-medium hover:text-orange-600 transition-colors"
            >
              Drafts ×
            </button>
          )}
        </div>
      </header>

      {/* ── Form ── */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-10">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Title */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Snippet Title <span className="text-red-400">*</span>
            </Label>
            <Input
              type="text"
              placeholder="e.g. Auth Middleware for Express"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              className={`h-11 bg-white border text-gray-900 text-sm placeholder:text-gray-400 rounded-lg
                focus-visible:ring-1 focus-visible:ring-orange-400 focus-visible:border-orange-400 transition-colors
                ${errors.title ? "border-red-400" : "border-gray-200 hover:border-gray-300"}`}
            />
            {errors.title && (
              <p className="flex items-center gap-1.5 text-red-500 text-xs">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Language + Visibility */}
          <div className="grid grid-cols-2 gap-4">
            {/* Language */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Programming Language <span className="text-red-400">*</span>
              </Label>
              <Select
                value={form.language}
                onValueChange={(v) => set("language", v)}
              >
                <SelectTrigger
                  className={`h-11 bg-white text-sm text-gray-900 border rounded-lg
                    focus:ring-1 focus:ring-orange-400 focus:border-orange-400 transition-colors
                    ${errors.language ? "border-red-400" : "border-gray-200 hover:border-gray-300"}`}
                >
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem
                      key={lang}
                      value={lang.toLowerCase()}
                      className="text-sm"
                    >
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.language && (
                <p className="flex items-center gap-1.5 text-red-500 text-xs">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.language}
                </p>
              )}
            </div>

            {/* Visibility */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Visibility
              </Label>
              <div className="h-11 bg-white border border-gray-200 rounded-lg px-4 flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {form.is_public ? "Public" : "Make this snippet public"}
                </span>
                <Switch
                  checked={form.is_public}
                  onCheckedChange={(v) => set("is_public", v)}
                  className="data-[state=checked]:bg-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Code editor */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Code <span className="text-red-400">*</span>
            </Label>
            <CodeEditor
              value={form.code}
              onChange={(v) => set("code", v)}
              language={form.language || "plaintext"}
              error={errors.code}
            />
            {errors.code && (
              <p className="flex items-center gap-1.5 text-red-500 text-xs">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.code}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Description{" "}
              <span className="text-gray-400 normal-case font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              placeholder="Describe what this snippet does and any dependencies it might have..."
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              className="bg-white border-gray-200 hover:border-gray-300 text-sm text-gray-900
                placeholder:text-gray-400 rounded-lg resize-none
                focus-visible:ring-1 focus-visible:ring-orange-400 focus-visible:border-orange-400 transition-colors"
            />
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Tags{" "}
              <span className="text-gray-400 normal-case font-normal">
                (optional)
              </span>
            </Label>
            <TagsInput
              tags={form.tags}
              onChange={(tags) => set("tags", tags)}
              placeholder="Add tag..."
            />
            <p className="text-xs text-gray-400">
              Press Enter or comma to add a tag
            </p>
          </div>
        </form>
      </main>

      {/* ── Sticky footer actions ── */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 px-4 sm:px-6 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isPending}
            className="h-10 px-5 border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium"
          >
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={isPending}
            className="h-10 px-6 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold rounded-lg shadow-sm shadow-orange-200 gap-2 text-sm"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isEdit ? "Updating…" : "Saving…"}
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {isEdit ? "Update Snippet" : "Save Snippet"}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
