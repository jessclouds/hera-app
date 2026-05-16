import { StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/theme";
import { Button } from "./Button";

type EmptyStateProps = {
  icon?: string;
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ icon = "♡", title, body, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.root}>
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.xl,
    backgroundColor: colors.white,
    borderRadius: spacing.radiusXl,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.blush200,
  },
  icon: { fontSize: 30 },
  title: { ...typography.h3, color: colors.cocoa, textAlign: "center" },
  body: { ...typography.body, color: colors.mauve, textAlign: "center" },
});
