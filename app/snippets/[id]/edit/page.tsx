
import SnippetFormPage from "@/features/snippet/components/SnippetForm";
import { getSnippet } from "@/lib/api/snippet";
import React from "react";

const EditSnippetPage = async ({ params }: { params: { id: string } }) => {
  const snippet = await getSnippet(params.id as string);
  return (
    <div>
      <SnippetFormPage snippet={snippet} />
    </div>
  );
};

export default EditSnippetPage;
