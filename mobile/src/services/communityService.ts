import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { CommunityPost, PostReactionKey } from "@/types";

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function createCommunityPost(post: CommunityPost, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId)) return post;
  const slug = post.category.toLowerCase().replace(/\s+/g, "-");
  const { data: community } = await supabase.from("communities").select("id").eq("slug", slug).maybeSingle();
  const { error } = await supabase.from("posts").insert({
    ...(isUuid(post.id) ? { id: post.id } : {}),
    user_id: userId,
    community_id: community?.id ?? null,
    title: post.title,
    body: post.body,
    need: post.need,
    is_anonymous: post.anonymous,
    trigger_warning: post.warning,
  });
  if (error) throw error;
  return post;
}

export async function reactToPost(postId: string, reaction: PostReactionKey, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(postId)) return { postId, reaction };
  const { error } = await supabase.from("reactions").upsert({
    post_id: postId,
    user_id: userId,
    reaction_type: reaction,
  });
  if (error) throw error;
  return { postId, reaction };
}

export async function savePostForUser(postId: string, saved: boolean, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(postId)) return { postId, saved };
  if (!saved) {
    await supabase.from("saved_posts").delete().eq("post_id", postId).eq("user_id", userId);
    return { postId, saved };
  }
  const { error } = await supabase.from("saved_posts").upsert({ post_id: postId, user_id: userId });
  if (error) throw error;
  return { postId, saved };
}

export async function addCommentToPost(postId: string, body: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(postId)) return { postId };
  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    user_id: userId,
    body,
    is_anonymous: true,
  });
  if (error) throw error;
  return { postId };
}

export async function voteForTopic(topicId: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId) || !isUuid(topicId)) return { topicId };
  const { error } = await supabase.from("topic_votes").upsert({ topic_id: topicId, user_id: userId });
  if (error) throw error;
  return { topicId };
}

export async function createTopicSuggestion(name: string, userId?: string) {
  if (!isSupabaseConfigured || !userId || !isUuid(userId)) return { name };
  const { error } = await supabase.from("topic_suggestions").insert({ user_id: userId, name });
  if (error) throw error;
  return { name };
}
