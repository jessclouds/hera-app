import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { MoodCheckin } from "@/types";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function saveMoodCheckin(checkin: MoodCheckin, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId)) return checkin;
  const { error } = await supabase.from("mood_checkins").insert({
    ...(isUuid(checkin.id) ? { id: checkin.id } : {}),
    user_id: userId,
    mood_value: checkin.value,
    mood_label: checkin.label,
    emoji: checkin.emoji,
    tags: checkin.tags,
    created_at: checkin.createdAt,
  });
  if (error) throw error;
  return checkin;
}
