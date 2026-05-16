import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

import { gradients, shadows, spacing } from "@/theme";

export function SupportFab() {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Need support" onPress={() => router.push("/modals/immediate-support")} style={styles.root}>
      <LinearGradient colors={gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
        <Text style={styles.text}>♡ Need support?</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    position: "absolute",
    right: spacing.lg,
    bottom: 96,
    borderRadius: 999,
    overflow: "hidden",
    ...shadows.card,
  },
  gradient: {
    minHeight: 46,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontWeight: "900",
    fontSize: 14,
  },
});
