import { router } from "expo-router";
import { useMemo } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { HeraHeader } from "@/components/HeraHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { communityCategories } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";
import { CommunityPost, PostReactionKey } from "@/types";

const reactionLabels: Record<PostReactionKey, string> = {
  feel: "I feel this",
  love: "Sending love",
  helpful: "Helpful",
  alone: "You are not alone",
};

const reactionKeys: PostReactionKey[] = ["feel", "love", "helpful", "alone"];
const EMPTY_REACTIONS: Readonly<Partial<Record<PostReactionKey, boolean>>> = Object.freeze({});

export default function CircleScreen() {
  const posts = useAppStore((state) => state.posts);
  const topics = useAppStore((state) => state.topics);
  const blockedUsers = useAppStore((state) => state.blockedUsers);
  const communityFilter = useAppStore((state) => state.communityFilter);
  const communitySearch = useAppStore((state) => state.communitySearch);
  const setCommunityFilter = useAppStore((state) => state.setCommunityFilter);
  const setCommunitySearch = useAppStore((state) => state.setCommunitySearch);
  const voteTopic = useAppStore((state) => state.voteTopic);
  const suggestTopic = useAppStore((state) => state.suggestTopic);
  const filtered = useMemo(() => {
    const queryText = communitySearch.trim().toLowerCase();
    return posts.filter((post) => {
      const visibleAuthor = !blockedUsers[post.author];
      const category = communityFilter === "All" || post.category === communityFilter;
      const query = !queryText || `${post.title} ${post.body} ${post.category}`.toLowerCase().includes(queryText);
      return visibleAuthor && category && query;
    });
  }, [blockedUsers, communityFilter, communitySearch, posts]);

  return (
    <Screen>
      <HeraHeader subtitle="Your supportive mother circle" />
      <Card variant="hero" style={styles.hero}>
        <Text style={styles.kicker}>☁ Community Support</Text>
        <Text style={styles.title}>You are not the only one</Text>
        <Text style={styles.body}>Read, post anonymously, and find mothers who understand the emotional side of motherhood.</Text>
      </Card>

      <TextInput
        placeholder="Search sleep, guilt, loneliness..."
        placeholderTextColor={colors.mauve}
        value={communitySearch}
        onChangeText={setCommunitySearch}
        style={styles.input}
      />

      <View style={styles.chips}>{communityCategories.map((category) => <Chip key={category} label={category} selected={communityFilter === category} onPress={() => setCommunityFilter(category)} />)}</View>

      <Card style={styles.stack}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.kicker}>The Soft Room</Text>
            <Text style={styles.sectionTitle}>Tender truths, heavily moderated</Text>
          </View>
          <Chip label="Safe space" selected />
        </View>
        <Text style={styles.body}>For feeling disconnected, lonely, guilty, changed, angry, or unlike yourself. Honest, hopeful, never shaming.</Text>
        <View style={styles.row}>
          <Button label="Post anonymously" onPress={() => router.push("/modals/post-create?safeRoom=true")} style={{ flex: 1 }} />
          <Button label="Rules" variant="secondary" onPress={() => Alert.alert("The Soft Room rules", "Empathy first. Use trigger warnings. No shaming, medical claims, or fear-based advice. Report anything unsafe.")} style={{ flex: 1 }} />
        </View>
      </Card>

      <SectionHeader title="Today in Circle" subtitle={`${filtered.length} supportive discussions`} action={<Button label="New post" variant="secondary" onPress={() => router.push("/modals/post-create")} />} />
      {filtered.length ? filtered.map((post) => <PostCard key={post.id} post={post} />) : <EmptyState title="This circle is quiet" body="You can be the first to open the door with a gentle post." actionLabel="Start a gentle post" onAction={() => router.push("/modals/post-create")} />}

      <Card style={styles.stack}>
        <Text style={styles.kicker}>Create together</Text>
        <Text style={styles.sectionTitle}>Topic voting</Text>
        {topics.map((topic) => (
          <View key={topic.id} style={styles.topicRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.topicName}>{topic.name}</Text>
              <Text style={styles.small}>{topic.votes} mothers need this too · {topic.status}</Text>
            </View>
            <Button label="Vote" variant="secondary" onPress={() => voteTopic(topic.id)} />
          </View>
        ))}
        <Button label="Suggest: Formula feeding without shame" variant="ghost" onPress={() => suggestTopic("Formula feeding without shame")} />
      </Card>
    </Screen>
  );
}

function PostCard({ post }: { post: CommunityPost }) {
  const reactToPost = useAppStore((state) => state.reactToPost);
  const savePost = useAppStore((state) => state.savePost);
  const addComment = useAppStore((state) => state.addComment);
  const reportTarget = useAppStore((state) => state.reportTarget);
  const blockUser = useAppStore((state) => state.blockUser);
  const saved = useAppStore((state) => state.savedPosts[post.id]);
  const postReactions = useAppStore((state) => state.reactions[post.id]);
  const reactions = postReactions ?? EMPTY_REACTIONS;

  function reportPost() {
    reportTarget(post.id, "post", "Community safety concern");
    Alert.alert("Report received", "This post has been added to the protected moderation queue in demo mode.");
  }

  function blockAuthor() {
    blockUser(post.author);
    Alert.alert("Blocked", "You will no longer see this author's demo posts.");
  }

  return (
    <Card style={styles.stack}>
      <View style={styles.rowBetween}>
        <View>
          <Text style={styles.author}>{post.anonymous ? "Anonymous mother" : post.author}</Text>
          <Text style={styles.small}>{post.category} · {post.need}</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={reportPost} style={styles.more}>
          <Text style={styles.moreText}>⋯</Text>
        </Pressable>
      </View>
      {post.warning ? <Chip label="Trigger warning" selected /> : null}
      <Text style={styles.postTitle}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
      <View style={styles.chips}>
        {reactionKeys.map((key) => (
          <Chip key={key} label={`${reactionLabels[key]} ${post.reactions[key]}`} selected={Boolean(reactions[key])} onPress={() => reactToPost(post.id, key)} />
        ))}
      </View>
      <View style={styles.row}>
        <Button label={`${post.comments} replies`} variant="secondary" onPress={() => addComment(post.id)} style={{ flex: 1 }} />
        <Button label={saved ? "Saved" : "Save"} variant="ghost" onPress={() => savePost(post.id)} style={{ flex: 1 }} />
      </View>
      <Button label="Block user" variant="ghost" onPress={blockAuthor} />
    </Card>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  small: { ...typography.small, color: colors.mauve },
  input: { minHeight: 52, borderRadius: spacing.radiusMd, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, paddingHorizontal: spacing.md, color: colors.cocoa },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  stack: { gap: spacing.sm },
  row: { flexDirection: "row", gap: spacing.sm },
  rowBetween: { flexDirection: "row", gap: spacing.md, alignItems: "center", justifyContent: "space-between" },
  topicRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md, borderRadius: spacing.radiusLg, backgroundColor: colors.white },
  topicName: { ...typography.body, color: colors.cocoa, fontWeight: "800" },
  author: { ...typography.body, color: colors.cocoa, fontWeight: "800" },
  postTitle: { ...typography.h3, color: colors.cocoa },
  more: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  moreText: { color: colors.mauve, fontSize: 22 },
});
