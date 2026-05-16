import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function reportContent(targetId: string, targetType: string, reason: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(targetId)) return { targetId, reason };
  const { error } = await supabase.from("reports").insert({
    reporter_id: userId,
    target_id: targetId,
    target_type: targetType,
    reason,
  });
  if (error) throw error;
  await supabase.from("moderation_queue").insert({
    target_id: targetId,
    target_type: targetType,
    reason,
    severity: reason.toLowerCase().includes("safety") ? "high" : "medium",
  });
  return { targetId, reason };
}

export async function blockUser(blockedUserId: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(blockedUserId)) return { blockedUserId };
  const { error } = await supabase.from("blocks").insert({
    blocker_id: userId,
    blocked_id: blockedUserId,
  });
  if (error) throw error;
  return { blockedUserId };
}
