import { LinearGradient } from "expo-linear-gradient";
import { PropsWithChildren } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { colors, gradients, shadows, spacing } from "@/theme";

type CardProps = PropsWithChildren<{
  variant?: "soft" | "hero" | "notice" | "danger";
  style?: StyleProp<ViewStyle>;
}>;

export function Card({ children, variant = "soft", style }: CardProps) {
  if (variant === "hero") {
    return (
      <LinearGradient colors={gradients.hero} style={[styles.base, styles.hero, style]}>
        {children}
      </LinearGradient>
    );
  }
  return <View style={[styles.base, styles[variant], style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: spacing.radiusXl,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.78)",
    padding: spacing.lg,
    ...shadows.card,
  },
  soft: {
    backgroundColor: colors.white,
  },
  hero: {
    minHeight: 158,
  },
  notice: {
    backgroundColor: "rgba(255,241,245,0.9)",
  },
  danger: {
    backgroundColor: "rgba(255,230,239,0.92)",
    borderColor: "rgba(184,74,98,0.32)",
  },
});
