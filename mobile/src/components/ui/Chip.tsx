import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text } from "react-native";

import { colors, gradients, spacing } from "@/theme";

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected, onPress }: ChipProps) {
  const content = <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>;
  return (
    <Pressable accessibilityRole={onPress ? "button" : undefined} onPress={onPress} style={({ pressed }) => [styles.base, pressed && styles.pressed]}>
      {selected ? (
        <LinearGradient colors={gradients.roseLavender} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
          {content}
        </LinearGradient>
      ) : (
        content
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 34,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
  },
  gradient: {
    minHeight: 34,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    color: colors.mauve,
    fontSize: 12,
    fontWeight: "800",
  },
  selectedLabel: { color: "white" },
  pressed: { transform: [{ scale: 0.98 }] },
});
