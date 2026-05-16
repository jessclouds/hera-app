import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/theme";

export function LoadingState({ label = "Hera is preparing this gently." }: { label?: string }) {
  return (
    <View style={styles.root}>
      <ActivityIndicator color={colors.rose500} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    padding: spacing.xl,
    alignItems: "center",
    gap: spacing.sm,
  },
  label: {
    ...typography.body,
    color: colors.mauve,
    textAlign: "center",
  },
});
