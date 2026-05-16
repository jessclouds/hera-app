import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { JournalEntry } from "@/types";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function saveJournalEntry(entry: JournalEntry, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId)) return entry;
  const { error } = await supabase.from("journal_entries").insert({
    ...(isUuid(entry.id) ? { id: entry.id } : {}),
    user_id: userId,
    entry_type: entry.type,
    content: entry.content,
    locked: entry.locked,
    created_at: entry.createdAt,
  });
  if (error) throw error;
  return entry;
}
