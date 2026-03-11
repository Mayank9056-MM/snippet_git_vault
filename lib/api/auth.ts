import { createClient } from "@/lib/supabase/client";
import { LoginFormData, SignUpFormData } from "@/types/auth/auth.types";
import { Profile } from "@/types/profile/profile.types";

/**
 * Sign up a new user with email, password, and display name
 */
export async function signUp({
  email,
  password,
  display_name,
}: SignUpFormData) {
  const supabase = createClient();

  // Generate a URL-safe username from display_name
  const baseUsername = display_name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");

  const username = `${baseUsername}_${Math.random().toString(36).slice(2, 7)}`;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name,
        username,
      },
    },
  });

  if (error) {
    if (error.message.toLowerCase().includes("already registered")) {
      throw new Error("An account with this email already exists");
    }
    throw new Error(error.message);
  }

  // Insert into profiles table
  if (data.user) {
    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      username,
      display_name,
      email: email.toLowerCase().trim(),
    });

    if (profileError && !profileError.message.includes("duplicate")) {
      throw new Error(profileError.message);
    }
  }

  return data;
}

/**
 * Log in an existing user
 */
export async function login({ email, password }: LoginFormData) {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Log out the current user
 */
export async function logout() {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }

  return true;
}

/**
 * Get the current user's profile
 */
export async function getCurrentUser(): Promise<Profile | null> {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) return null;

  return data as Profile;
}
