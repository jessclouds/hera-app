import { useState } from "react";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { configureNotifications } from "@/services/notificationService";
import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";
import { colors, spacing, typography } from "@/theme";
import { NotificationSettings } from "@/types";

const labels: Record<keyof NotificationSettings, string> = {
  mood: "Mood check-in",
  journal: "Evening journal",
  mentor: "Mentor check-ins",
  events: "Meetup reminders",
  community: "Community replies",
};

export default function NotificationsScreen() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const preferences = useAppStore((state) => state.notifications);
  const updateNotifications = useAppStore((state) => state.updateNotifications);
  const userId = useAuthStore((state) => state.userId);

  async function save() {
    setError("");
    try {
      setIsSaving(true);
      const token = await configureNotifications(userId, preferences);
      Alert.alert("Notifications saved", token ? "Push token saved for backend delivery." : "Local reminders are configured where permissions allow.");
    } catch {
      setError("Notifications could not be configured on this device right now. Your preferences are still saved locally.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Gentle notifications</Text>
        <Text style={styles.title}>No shame streaks. No pressure.</Text>
        <Text style={styles.body}>Just soft reminders when support may help.</Text>
      </Card>
      <Card style={styles.stack}>
        {(Object.keys(labels) as (keyof NotificationSettings)[]).map((key) => (
          <View key={key} style={styles.toggle}>
            <Text style={styles.toggleTitle}>{labels[key]}</Text>
            <Switch value={preferences[key]} onValueChange={(value) => updateNotifications(key, value)} trackColor={{ true: colors.rose300, false: colors.line }} />
          </View>
        ))}
        <Button label={isSaving ? "Saving..." : "Request permission and save reminders"} onPress={save} disabled={isSaving} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  error: { ...typography.small, color: colors.danger, textAlign: "center" },
  toggle: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.line },
  toggleTitle: { ...typography.body, color: colors.cocoa, fontWeight: "800" },
});
