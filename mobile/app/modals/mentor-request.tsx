import { router, useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, Text, TextInput } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { demoMentors } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function MentorRequestScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const mentor = demoMentors.find((item) => item.id === id) ?? demoMentors[0];
  const requestMentor = useAppStore((state) => state.requestMentor);
  const reportTarget = useAppStore((state) => state.reportTarget);

  function reportMentor() {
    reportTarget(mentor.id, "mentor", "Mentor request safety concern");
    Alert.alert("Report received", "This concern is saved to the protected moderation queue in demo mode.");
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Mentor request</Text>
        <Text style={styles.title}>Message {mentor.name}</Text>
        <Text style={styles.body}>Mentors offer lived-experience support. They are not therapists unless professionally verified.</Text>
      </Card>
      <TextInput multiline style={styles.input} placeholder="What kind of support would feel best?" />
      <Button label="Send mentor request" full onPress={() => { requestMentor(mentor.id); Alert.alert("Request sent", "Your request was sent softly in demo mode."); router.back(); }} />
      <Button label="Report safety concern" variant="ghost" full onPress={reportMentor} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  input: { minHeight: 170, borderRadius: spacing.radiusMd, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, padding: spacing.md, color: colors.cocoa, textAlignVertical: "top" },
});
