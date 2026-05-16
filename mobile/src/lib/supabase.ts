import "react-native-url-polyfill/auto";

import { createClient } from "@supabase/supabase-js";

import { safeAsyncStorage } from "./storage";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(supabaseUrl || "https://demo.supabase.co", supabaseAnonKey || "demo-key", {
  auth: {
    storage: safeAsyncStorage,
    autoRefreshToken: true,
    persistSession: isSupabaseConfigured,
    detectSessionInUrl: false,
  },
});
