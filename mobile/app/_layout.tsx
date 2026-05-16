import "react-native-url-polyfill/auto";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { colors } from "@/theme";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.blush100 }}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.blush100 },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="auth/welcome" />
        <Stack.Screen name="auth/sign-in" />
        <Stack.Screen name="auth/onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modals/immediate-support" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/privacy" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/notifications" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/post-create" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/journal-entry" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/mentor-request" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/mentor-dashboard" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/message-request" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/match-preferences" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/safety-checklist" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/event-chat" options={{ presentation: "modal" }} />
        <Stack.Screen name="modals/event-detail" options={{ presentation: "modal" }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
