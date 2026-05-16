import { Tabs } from "expo-router";
import { Text } from "react-native";

import { SupportFab } from "@/components/SupportFab";
import { colors } from "@/theme";

export default function TabsLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.rose700,
          tabBarInactiveTintColor: colors.mauve,
          tabBarStyle: {
            position: "absolute",
            left: 18,
            right: 18,
            bottom: 18,
            height: 72,
            borderRadius: 28,
            backgroundColor: "rgba(255,255,255,0.88)",
            borderTopWidth: 0,
            paddingTop: 8,
          },
          tabBarLabelStyle: { fontWeight: "800", fontSize: 11 },
        }}
      >
        <Tabs.Screen name="care" options={{ title: "Care", tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>♡</Text> }} />
        <Tabs.Screen name="circle" options={{ title: "Circle", tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>☁</Text> }} />
        <Tabs.Screen name="nearby" options={{ title: "Nearby", tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>✦</Text> }} />
      </Tabs>
      <SupportFab />
    </>
  );
}
