import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function rsvpToEvent(eventId: string, userId?: string, waitlist = false) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(eventId)) return { eventId, status: waitlist ? "waitlisted" : "going" };
  const { error } = await supabase.from("rsvps").upsert({
    event_id: eventId,
    user_id: userId,
    status: waitlist ? "waitlisted" : "going",
  });
  if (error) throw error;
  return { eventId, status: waitlist ? "waitlisted" : "going" };
}

export async function sendEventChatMessage(eventId: string, body: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(eventId)) return { eventId, body };
  const { data: conversation, error: conversationError } = await supabase.from("conversations").insert({}).select("id").single();
  if (conversationError) throw conversationError;
  const { error } = await supabase.from("messages").insert({
    conversation_id: conversation.id,
    sender_id: userId,
    body: `[event:${eventId}] ${body}`,
  });
  if (error) throw error;
  return { eventId, body };
}
