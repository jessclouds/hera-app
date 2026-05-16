import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

const checklist = [
  { id: "public-place", label: "Meet in a public, baby-friendly place." },
  { id: "approx-location", label: "Keep exact home address private." },
  { id: "trusted-person", label: "Tell a trusted person where you are going." },
  { id: "leave-anytime", label: "Give yourself permission to leave anytime." },
  { id: "report", label: "Report anything that feels unsafe or pressuring." },
];

export default function SafetyChecklistScreen() {
  const saved = useAppStore((state) => state.safetyChecklist);
  const toggle = useAppStore((state) => state.toggleSafetyChecklistItem);
  const completed = checklist.filter((item) => saved[item.id]).length;

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Meetup safety</Text>
        <Text style={styles.title}>Gentle boundaries count</Text>
        <Text style={styles.body}>Use this before any in-person meetup. Hera hides exact location by default.</Text>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>{completed}/{checklist.length} ready</Text>
        {checklist.map((item) => {
          const checked = Boolean(saved[item.id]);
          return (
            <Pressable key={item.id} accessibilityRole="checkbox" accessibilityState={{ checked }} onPress={() => toggle(item.id)} style={styles.item}>
              <View style={[styles.check, checked && styles.checkOn]}>
                <Text style={styles.checkText}>{checked ? "✓" : ""}</Text>
              </View>
              <Text style={styles.itemText}>{item.label}</Text>
            </Pressable>
          );
        })}
      </Card>

      <Button label="Done" full onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  item: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: spacing.sm },
  itemText: { ...typography.body, color: colors.cocoa, flex: 1 },
  check: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: colors.rose300, alignItems: "center", justifyContent: "center", backgroundColor: colors.white },
  checkOn: { backgroundColor: colors.rose400, borderColor: colors.rose400 },
  checkText: { color: colors.white, fontWeight: "900" },
});
