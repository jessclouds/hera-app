import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { demoMentors, demoMothers } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function MessageRequestScreen() {
  const { id, type } = useLocalSearchParams<{ id?: string; type?: "mother" | "mentor" }>();
  const sendMessageRequest = useAppStore((state) => state.sendMessageRequest);
  const target =
    type === "mentor"
      ? demoMentors.find((item) => item.id === id)
      : demoMothers.find((item) => item.id === id);
  const [message, setMessage] = useState(
    target ? `Hi ${target.name}, I would love to connect gently when you have space.` : "",
  );

  function send() {
    const sent = sendMessageRequest(id ?? "unknown", type ?? "mother", message);
    if (!sent) {
      Alert.alert("Add a short message", "A few gentle words help this request feel personal.");
      return;
    }
    Alert.alert("Request sent", "Your message request was saved and will sync when Hera is connected.");
    router.back();
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Message request</Text>
        <Text style={styles.title}>{target ? `Reach out to ${target.name}` : "Reach out gently"}</Text>
        <Text style={styles.body}>Hera starts with a request so no one receives unexpected direct messages.</Text>
      </Card>
      <TextInput
        multiline
        value={message}
        onChangeText={setMessage}
        placeholder="Write a gentle first message."
        placeholderTextColor={colors.mauve}
        style={styles.input}
      />
      <Button label="Send request" full onPress={send} />
      <Button label="Cancel" variant="ghost" full onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  input: {
    minHeight: 170,
    borderRadius: spacing.radiusMd,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    color: colors.cocoa,
    textAlignVertical: "top",
  },
});
