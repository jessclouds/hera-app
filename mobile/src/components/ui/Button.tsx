import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from "react-native";

import { colors, gradients, shadows, spacing } from "@/theme";

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  full?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = "primary", full, disabled, style }: ButtonProps) {
  const isPrimary = variant === "primary" || variant === "danger";
  const gradientColors: readonly [string, string] = variant === "danger" ? [colors.rose700, colors.danger] : gradients.primary;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.base, styles[variant], full && styles.full, disabled && styles.disabled, pressed && styles.pressed, style]}
    >
      {isPrimary ? (
        <LinearGradient colors={gradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
          <Text style={[styles.label, styles.primaryLabel]}>{label}</Text>
        </LinearGradient>
      ) : (
        <Text style={[styles.label, variant === "ghost" ? styles.ghostLabel : styles.secondaryLabel]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 46,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  full: { width: "100%" },
  primary: { ...shadows.card },
  danger: { ...shadows.card },
  secondary: {
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
  },
  ghost: {
    paddingHorizontal: spacing.md,
    backgroundColor: "rgba(255,241,245,0.72)",
  },
  gradient: {
    minHeight: 46,
    width: "100%",
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
  },
  primaryLabel: { color: "white" },
  secondaryLabel: { color: colors.rose700 },
  ghostLabel: { color: colors.mauve },
  pressed: { transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.48 },
});
