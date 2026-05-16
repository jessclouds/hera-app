import { router } from "expo-router";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";

import { HeraLogo } from "@/components/branding/HeraLogo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";
import { colors, spacing, typography } from "@/theme";
import { PrivacySettings } from "@/types";

const labels: Record<keyof PrivacySettings, string> = {
  anonymousMode: "Anonymous mode",
  hideExactLocation: "Hide exact location",
  journalLock: "Lock journal with biometrics",
  aiPersonalization: "AI personalization opt-in",
  safetyMonitoring: "Opt-in journal safety monitoring",
};

export default function PrivacyScreen() {
  const privacy = useAppStore((state) => state.privacy);
  const updatePrivacy = useAppStore((state) => state.updatePrivacy);
  const resetDemoData = useAppStore((state) => state.resetDemoData);
  const signOut = useAuthStore((state) => state.signOut);

  async function reset() {
    resetDemoData();
    await signOut();
    router.replace("/auth/welcome");
  }

  return (
    <Screen>
      <HeraLogo size={92} />
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Privacy controls</Text>
        <Text style={styles.title}>Private by default</Text>
        <Text style={styles.body}>You choose what becomes visible. Journals and exact location stay private by default.</Text>
      </Card>
      <Card style={styles.stack}>
        {(Object.keys(labels) as (keyof PrivacySettings)[]).map((key) => (
          <View key={key} style={styles.toggle}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>{labels[key]}</Text>
              <Text style={styles.small}>{key === "safetyMonitoring" ? "Off by default. Only enable with explicit consent." : "You can change this anytime."}</Text>
            </View>
            <Switch value={privacy[key]} onValueChange={(value) => updatePrivacy(key, value)} trackColor={{ true: colors.rose300, false: colors.line }} />
          </View>
        ))}
      </Card>
      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Data controls</Text>
        <Button label="Sign out" variant="secondary" onPress={async () => { await signOut(); router.replace("/auth/welcome"); }} />
        <Button label="Export my data" variant="secondary" onPress={() => Alert.alert("Data export", "A live Hera deployment should generate a downloadable user data archive.")} />
        <Button label="Delete account" variant="danger" onPress={() => Alert.alert("Delete account", "A live Hera deployment must confirm identity, remove private data safely, and preserve legally required moderation records.")} />
        <Button label="Delete local demo data" variant="ghost" onPress={reset} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  small: { ...typography.small, color: colors.mauve },
  toggle: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.line },
  toggleTitle: { ...typography.body, color: colors.cocoa, fontWeight: "800" },
});
