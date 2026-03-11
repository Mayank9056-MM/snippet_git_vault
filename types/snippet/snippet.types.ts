import { Profile } from "../profile/profile.types";

export interface Snippet {
  id: string;
  user_id: string;
  title: string;
  language: string;
  description?: string | null;
  code: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  snippet_tags?: SnippetTag[];
  profiles?: Pick<Profile, "username" | "display_name">;
}

export interface SnippetInsert {
  user_id: string;
  title: string;
  language: string;
  description?: string;
  code: string;
  is_public?: boolean;
}

export interface SnippetUpdate {
  title?: string;
  language?: string;
  description?: string;
  code?: string;
  is_public?: boolean;
}

export interface Tag {
  id: string;
  name: string;
}

export interface SnippetTag {
  tag_id: string;
  tags: Tag;
}

export interface SnippetShare {
  id: string;
  snippet_id: string;
  shared_with: string;
  created_at: string;
  profiles?: Pick<Profile, "id" | "display_name"> & { email: string };
}