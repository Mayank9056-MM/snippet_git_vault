"use client";

import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useSnippet } from "../hooks/useSnippet";
import SnippetFormPage from "./SnippetForm";

export default function EditSnippetPage() {
  const params = useParams();
  const id = params?.id as string;

  const { data: snippet, isLoading, isError } = useSnippet(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
      </div>
    );
  }

  if (isError || !snippet) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-sm">Snippet not found.</p>
        </div>
      </div>
    );
  }

  return <SnippetFormPage snippet={snippet} />;
}