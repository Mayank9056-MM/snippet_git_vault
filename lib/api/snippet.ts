import {
  Snippet,
  SnippetInsert,
  SnippetUpdate,
} from "@/types/snippet/snippet.types";
import { createClient } from "../supabase/client";

/**
 * Fetch all snippets for the current user
 */
export async function getSnippets(userId: string): Promise<Snippet[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("snippets")
    .select(
      `
      *,
      snippet_tags (
        tag_id,
        tags (
          id,
          name
        )
      )
    `,
    )
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as Snippet[];
}

/**
 * Fetch single snippet
 */
export async function getSnippet(id: string): Promise<Snippet> {
  if (!id) throw new Error("Snippet id is required");
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log("SERVER USER:", user);

  const { data, error } = await supabase
    .from("snippets")
    .select(
      `
      *,
      snippet_tags (
        tag_id,
        tags (
          id,
          name
        )
      )
    `,
    )
    .eq("id", id)
    .maybeSingle();

  console.log(data, error, "sippet api");

  if (error) {
    throw new Error(error.message);
  }

  return data as Snippet;
}

/**
 * Create snippet
 */
export async function createSnippet(snippet: SnippetInsert) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("snippets")
    .insert(snippet)
    .select()
    .single();

  console.log(data, error, "data");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Update snippet
 */
export async function updateSnippet(id: string, updates: SnippetUpdate) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("snippets")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Delete snippet
 */
export async function deleteSnippet(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("snippets").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}

/**
 * Fetch shares of snippet
 */
export async function getSnippetShares(snippetId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("snippet_shares")
    .select(
      `
      id,
      profiles (
        id,
        email,
        display_name
      )
    `,
    )
    .eq("snippet_id", snippetId);

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Share snippet with user
 */
export async function addSnippetShare(snippetId: string, userId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("snippet_shares")
    .insert({
      snippet_id: snippetId,
      shared_with: userId,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Remove share
 */
export async function removeSnippetShare(shareId: string) {
  const supabase = createClient();
  const { error } = await supabase
    .from("snippet_shares")
    .delete()
    .eq("id", shareId);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}

/**
 * Fetch public snippet
 */
export async function getPublicSnippet(id: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("snippets")
    .select(
      `
      *,
      profiles (
        username,
        display_name
      )
    `,
    )
    .eq("id", id)
    .eq("is_public", true)
    .single();

  if (error) {
    throw new Error("Snippet not found");
  }

  return data;
}

/**
 * Fetch public snippets for user profile
 */
export async function getPublicUserSnippets(username: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select(
      `
      username,
      display_name,
      snippets (
        id,
        title,
        language,
        description,
        created_at
      )
    `,
    )
    .eq("username", username)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Look up a profile by email address.
 * Returns null if no account exists with that email.
 */
export async function lookupProfileByEmail(email: string) {
  const supabase = createClient();

  // auth.users is not directly queryable from the client — we query
  // your public profiles table which stores the same id as auth.users.
  // Requires a `email` column on profiles, OR we join through auth RPC.
  // Most setups expose email via a view or store it on profiles at signup.
  const { data, error } = await supabase
    .from("profiles")
    .select("id, display_name, email")
    .eq("email", email.toLowerCase().trim())
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data; // null if not found
}