import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/theme";
import { Button } from "./Button";
import { Card } from "./Card";

export function SafetyBanner({ body }: { body?: string }) {
  return (
    <Card variant="danger" style={styles.card}>
      <View style={styles.copy}>
        <Text style={styles.kicker}>Safety first</Text>
        <Text style={styles.body}>{body ?? "If you or your baby may be unsafe, choose real-time help now. Hera cannot provide emergency response."}</Text>
      </View>
      <Button label="Immediate support" variant="danger" onPress={() => router.push("/modals/immediate-support")} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  copy: { gap: spacing.xs },
  kicker: { ...typography.kicker, color: colors.rose700 },
  body: { ...typography.body, color: colors.mauve },
});
