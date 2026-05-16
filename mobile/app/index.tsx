import { Redirect } from "expo-router";

import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";

export default function Index() {
  const isSignedIn = useAuthStore((state) => state.isSignedIn);
  const onboardingComplete = useAppStore((state) => state.onboardingComplete);

  if (!isSignedIn) return <Redirect href="/auth/welcome" />;
  if (!onboardingComplete) return <Redirect href="/auth/onboarding" />;
  return <Redirect href="/(tabs)/care" />;
}
