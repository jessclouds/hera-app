import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { HeraLogo } from "@/components/branding/HeraLogo";
import { colors, spacing, typography } from "@/theme";

export function HeraHeader({ subtitle }: { subtitle: string }) {
  return (
    <View style={styles.header}>
      <Pressable accessibilityRole="button" accessibilityLabel="Privacy settings" onPress={() => router.push("/modals/privacy")} style={styles.iconButton}>
        <Text>🔒</Text>
      </Pressable>
      <View style={styles.brand}>
        <HeraLogo size={42} showWordmark={false} />
        <View>
          <Text style={styles.name}>Hera</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Notifications" onPress={() => router.push("/modals/notifications")} style={styles.iconButton}>
        <Text>🔔</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.screenX,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  name: { ...typography.h3, color: colors.cocoa },
  subtitle: { ...typography.small, color: colors.mauve },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
});
