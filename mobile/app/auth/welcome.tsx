import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { HeraLogo } from "@/components/branding/HeraLogo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { colors, spacing, typography } from "@/theme";
import { useAuthStore } from "@/store/useAuthStore";

export default function WelcomeScreen() {
  const continueAsGuest = useAuthStore((state) => state.continueAsGuest);

  function startDemo() {
    continueAsGuest();
    router.replace("/auth/onboarding");
  }

  return (
    <Screen>
      <View style={styles.brand}>
        <HeraLogo size={132} />
        <Text style={styles.brandSub}>A softer place for the emotional side of motherhood.</Text>
      </View>

      <Card variant="hero" style={styles.hero}>
        <Text style={styles.kicker}>♡ Soft, private, mother-led</Text>
        <Text style={styles.title}>You deserve care too.</Text>
        <Text style={styles.body}>Track feelings, find your circle, connect with mentors, and build real-life support without pressure or shame.</Text>
      </Card>

      <Button label="Continue in demo mode" full onPress={startDemo} />
      <Button label="Sign in or create account" variant="secondary" full onPress={() => router.push("/auth/sign-in")} />
      <Button label="I need support now" variant="danger" full onPress={() => router.push("/modals/immediate-support")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: {
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: spacing.xl,
  },
  brandSub: { ...typography.body, color: colors.mauve, textAlign: "center" },
  hero: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
});
