import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function requestMentor(mentorId: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(mentorId)) return { mentorId, status: "requested" as const };
  const { error } = await supabase.from("mentorship_matches").insert({
    mentor_id: mentorId,
    mentee_id: userId,
    status: "requested",
  });
  if (error) throw error;
  return { mentorId, status: "requested" as const };
}

export async function updateMentorshipRequest(matchId: string, status: "accepted" | "declined") {
  if (!isSupabaseConfigured || !isUuid(matchId)) return { matchId, status };
  const { error } = await supabase.from("mentorship_matches").update({ status }).eq("id", matchId);
  if (error) throw error;
  return { matchId, status };
}

export async function submitMentorProfile(userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId)) return { status: "submitted" as const };
  const { error } = await supabase.from("mentor_profiles").upsert({
    user_id: userId,
    safety_training_completed: true,
    application_status: "submitted",
  });
  if (error) throw error;
  return { status: "submitted" as const };
}
