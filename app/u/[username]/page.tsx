import { notFound } from "next/navigation";
import { getPublicUserSnippets } from "@/lib/api/snippet";
import { PublicProfileView } from "@/features/auth/components/PublicProfileView";

interface PageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { username } = await params;
  try {
    const data = await getPublicUserSnippets(username);
    return {
      title: `${data.display_name} (@${data.username}) — SnippetVault`,
      description: `Browse ${data.display_name}'s public code snippets on SnippetVault.`,
    };
  } catch {
    return { title: "Profile not found — SnippetVault" };
  }
}

export default async function PublicProfilePage({ params }: PageProps) {
  const { username } = await params;

  let profileData;
  try {
    profileData = await getPublicUserSnippets(username);
  } catch {
    notFound();
  }

  if (!profileData) notFound();

  return <PublicProfileView profile={profileData} />;
}