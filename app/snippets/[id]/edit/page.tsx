import SnippetFormPage from "@/features/snippet/components/SnippetForm";

const EditSnippetPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  return (
    <div>
      <SnippetFormPage snippetId={id} />
    </div>
  );
};

export default EditSnippetPage;
