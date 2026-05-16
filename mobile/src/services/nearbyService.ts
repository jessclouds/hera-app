import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function sendWave(matchId: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(matchId)) return { matchId };
  const { data: conversation, error: conversationError } = await supabase.from("conversations").insert({}).select("id").single();
  if (conversationError) throw conversationError;
  const { error } = await supabase.from("messages").insert({
    conversation_id: conversation.id,
    sender_id: userId,
    body: `[wave:${matchId}] A gentle wave from Hera.`,
  });
  if (error) throw error;
  return { matchId };
}

export async function sendMessageRequest(targetId: string, body: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(targetId)) return { targetId, body };
  const { data: conversation, error: conversationError } = await supabase.from("conversations").insert({}).select("id").single();
  if (conversationError) throw conversationError;
  const { error } = await supabase.from("messages").insert({
    conversation_id: conversation.id,
    sender_id: userId,
    body,
  });
  if (error) throw error;
  return { targetId, body };
}
