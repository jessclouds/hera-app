import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { demoEvents } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function EventChatScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const event = demoEvents.find((item) => item.id === id) ?? demoEvents[0];
  const allMessages = useAppStore((state) => state.eventChatMessages);
  const messages = useMemo(() => allMessages.filter((message) => message.eventId === event.id), [allMessages, event.id]);
  const addMessage = useAppStore((state) => state.addEventChatMessage);
  const [draft, setDraft] = useState("");

  function send() {
    const sent = addMessage(event.id, draft);
    if (!sent) {
      Alert.alert("Write a short message", "One practical question is enough.");
      return;
    }
    setDraft("");
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Event chat</Text>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.body}>Ask practical questions before attending. Share exact personal details only when you feel comfortable.</Text>
      </Card>

      <Card style={styles.stack}>
        <ChatBubble author="Host" body="We meet near the main entrance. Strollers and late arrivals are welcome." />
        {messages.map((message) => (
          <ChatBubble key={message.id} author={message.author} body={message.body} />
        ))}
      </Card>

      <View style={styles.composer}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Ask the host a gentle question."
          placeholderTextColor={colors.mauve}
          style={styles.input}
        />
        <Button label="Send" onPress={send} />
      </View>
      <Button label="Done" variant="ghost" full onPress={() => router.back()} />
    </Screen>
  );
}

function ChatBubble({ author, body }: { author: string; body: string }) {
  return (
    <View style={styles.bubble}>
      <Text style={styles.author}>{author}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  author: { ...typography.small, color: colors.rose700, fontWeight: "900" },
  bubble: { gap: 4, padding: spacing.md, borderRadius: spacing.radiusLg, backgroundColor: colors.white },
  composer: { flexDirection: "row", gap: spacing.sm, alignItems: "center" },
  input: {
    flex: 1,
    minHeight: 48,
    borderRadius: spacing.radiusMd,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    color: colors.cocoa,
  },
});
