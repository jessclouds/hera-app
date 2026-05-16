import { router } from "expo-router";
import { Alert, StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { demoHelplines } from "@/data/helplines";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function ImmediateSupportScreen() {
  const clearSafetyEscalation = useAppStore((state) => state.clearSafetyEscalation);
  return (
    <Screen>
      <Card variant="danger" style={styles.stack}>
        <Text style={styles.kicker}>Safety first</Text>
        <Text style={styles.title}>You deserve immediate support</Text>
        <Text style={styles.body}>If you or your baby may be unsafe, contact emergency services now or move near another trusted adult. Hera cannot provide emergency response, diagnosis, or treatment.</Text>
      </Card>
      {demoHelplines.map((item) => (
        <Card key={item.id} style={styles.stack}>
          <Text style={styles.sectionTitle}>{item.title}</Text>
          <Text style={styles.body}>{item.detail}</Text>
          <Button label={item.actionLabel} variant={item.id === "emergency" ? "danger" : "secondary"} onPress={() => Alert.alert("Resource setup needed", `Hera must connect to verified local resources for: ${item.title}`)} />
        </Card>
      ))}
      <Button label="Contact trusted person" variant="secondary" full onPress={() => Alert.alert("Trusted contact", "Hera should open SMS or your contact picker here with your consent.")} />
      <Button label="I am safe right now" variant="ghost" full onPress={() => { clearSafetyEscalation(); router.back(); }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
});
