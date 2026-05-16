import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { demoEvents } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const event = demoEvents.find((item) => item.id === id) ?? demoEvents[0];
  const rsvp = useAppStore((state) => state.rsvp);
  const full = event.seats >= event.capacity;
  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>{event.host}</Text>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.body}>{event.time} · {event.place}</Text>
      </Card>
      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>{event.type}</Text>
        <Text style={styles.body}>{event.description}</Text>
        <View style={styles.chips}>{event.tags.map((tag) => <Chip key={tag} label={tag} />)}</View>
        <Button label={full ? "Join waitlist" : "RSVP"} onPress={() => rsvp(event.id, full)} />
        <Button label="Open event chat" variant="secondary" onPress={() => router.push(`/modals/event-chat?id=${event.id}` as never)} />
      </Card>
      <Card variant="notice" style={styles.stack}>
        <Text style={styles.kicker}>Safety checklist</Text>
        <Text style={styles.body}>Meet in public or verified spaces. Share event details with a trusted person. Leave anytime without explaining.</Text>
        <Button label="Open checklist" variant="secondary" onPress={() => router.push("/modals/safety-checklist" as never)} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
});
