import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { Profile } from "@/types";

export async function sendMagicLink(email: string) {
  if (!isSupabaseConfigured) {
    return { demo: true, email };
  }
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true },
  });
  if (error) throw error;
  return { demo: false, email };
}

export async function signOutFromBackend() {
  if (isSupabaseConfigured) {
    await supabase.auth.signOut();
  }
}

export async function upsertProfile(profile: Profile) {
  if (!isSupabaseConfigured) return profile;
  const { error } = await supabase.from("profiles").upsert({
    id: profile.id,
    display_name: profile.name,
    anonymous_name: profile.anonymousName,
  });
  if (error) throw error;
  return profile;
}
