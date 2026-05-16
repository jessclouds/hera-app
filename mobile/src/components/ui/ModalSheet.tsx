import { PropsWithChildren } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { colors, shadows, spacing, typography } from "@/theme";

type ModalSheetProps = PropsWithChildren<{
  visible: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
}>;

export function ModalSheet({ visible, title, subtitle, onClose, children }: ModalSheetProps) {
  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{title}</Text>
              {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={styles.close}>
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(62,42,50,0.22)",
    justifyContent: "flex-end",
    padding: spacing.md,
  },
  sheet: {
    maxHeight: "86%",
    borderRadius: 34,
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.cream,
    ...shadows.soft,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  title: {
    ...typography.h2,
    color: colors.cocoa,
  },
  subtitle: {
    ...typography.body,
    color: colors.mauve,
    marginTop: spacing.xs,
  },
  close: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    color: colors.mauve,
    fontSize: 24,
    fontWeight: "800",
  },
});
