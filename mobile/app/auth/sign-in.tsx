import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput } from "react-native";

import { HeraLogo } from "@/components/branding/HeraLogo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { colors, spacing, typography } from "@/theme";
import { useAuthStore } from "@/store/useAuthStore";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const requestMagicLink = useAuthStore((state) => state.requestMagicLink);
  const authMessage = useAuthStore((state) => state.authMessage);

  async function submit() {
    setError("");
    if (!email.includes("@")) {
      Alert.alert("Add your email", "Use an email address so Hera can send a magic link or OTP.");
      return;
    }
    try {
      setIsSubmitting(true);
      await requestMagicLink(email.trim());
      router.replace("/auth/onboarding");
    } catch {
      setError("Hera could not send a link just now. You can try again or continue in demo mode from the welcome screen.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Screen>
      <HeraLogo size={96} />
      <Card variant="hero" style={styles.card}>
        <Text style={styles.kicker}>Secure sign in</Text>
        <Text style={styles.title}>Welcome back to Hera</Text>
        <Text style={styles.body}>Email magic link and OTP-ready auth through Supabase. Demo mode signs in locally when keys are missing.</Text>
      </Card>
      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="you@example.com"
        placeholderTextColor={colors.mauve}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <Button label={isSubmitting ? "Sending..." : "Send magic link"} full onPress={submit} disabled={isSubmitting} />
      <Button label="Back" variant="ghost" full onPress={() => router.back()} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {authMessage ? <Text style={styles.note}>{authMessage}</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  input: {
    minHeight: 52,
    borderRadius: spacing.radiusMd,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    color: colors.cocoa,
  },
  error: { ...typography.small, color: colors.danger, textAlign: "center" },
  note: { ...typography.small, color: colors.mauve, textAlign: "center" },
});
