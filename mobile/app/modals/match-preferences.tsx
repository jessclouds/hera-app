import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

const distances = ["Nearby", "Wider circle"] as const;
const availability = ["Weekdays", "Weekends", "Evenings"] as const;
const communication = ["Text first", "Voice notes", "Meetups"] as const;

export default function MatchPreferencesScreen() {
  const saved = useAppStore((state) => state.matchPreferences);
  const updateMatchPreferences = useAppStore((state) => state.updateMatchPreferences);
  const [preferences, setPreferences] = useState(saved);

  function save() {
    updateMatchPreferences(preferences);
    router.back();
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Match preferences</Text>
        <Text style={styles.title}>Shape your village softly</Text>
        <Text style={styles.body}>Hera uses approximate preferences only. Exact location stays hidden by default.</Text>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Distance</Text>
        <View style={styles.chips}>
          {distances.map((item) => (
            <Chip key={item} label={item} selected={preferences.distance === item} onPress={() => setPreferences({ ...preferences, distance: item })} />
          ))}
        </View>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Best time</Text>
        <View style={styles.chips}>
          {availability.map((item) => (
            <Chip key={item} label={item} selected={preferences.availability === item} onPress={() => setPreferences({ ...preferences, availability: item })} />
          ))}
        </View>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Connection style</Text>
        <View style={styles.chips}>
          {communication.map((item) => (
            <Chip key={item} label={item} selected={preferences.communication === item} onPress={() => setPreferences({ ...preferences, communication: item })} />
          ))}
        </View>
        <View style={styles.toggle}>
          <View style={{ flex: 1 }}>
            <Text style={styles.toggleTitle}>Prefer similar baby age</Text>
            <Text style={styles.small}>Useful for sleep, feeding, and stage-specific support.</Text>
          </View>
          <Switch
            value={preferences.similarBabyAge}
            onValueChange={(similarBabyAge) => setPreferences({ ...preferences, similarBabyAge })}
            trackColor={{ true: colors.rose300, false: colors.line }}
          />
        </View>
      </Card>

      <Button label="Save preferences" full onPress={save} />
      <Button label="Cancel" variant="ghost" full onPress={() => router.back()} />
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
  small: { ...typography.small, color: colors.mauve },
  toggle: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  toggleTitle: { ...typography.body, color: colors.cocoa, fontWeight: "800" },
});
