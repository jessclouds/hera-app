import { scheduleLocalReminder, savePushTokenIfAvailable } from "@/lib/notifications";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { NotificationSettings } from "@/types";

export async function configureNotifications(userId: string | undefined, preferences: NotificationSettings) {
  const token = await savePushTokenIfAvailable();
  if (preferences.mood) {
    await scheduleLocalReminder("mood", "A soft check-in", "How is your heart today?", 60 * 60 * 24);
  }
  if (preferences.journal) {
    await scheduleLocalReminder("journal", "Leave the day here", "One sentence is enough.", 60 * 60 * 22);
  }
  if (!isSupabaseConfigured || !userId) return token;
  await supabase.from("notification_preferences").upsert({ user_id: userId, ...preferences });
  if (token) await supabase.from("devices").upsert({ user_id: userId, push_token: token });
  return token;
}
