import * as Device from "expo-device";

import { setSecureValue } from "./storage";

export async function requestNotificationAccess() {
  const Notifications = await import("expo-notifications");
  const current = await Notifications.getPermissionsAsync();
  const finalStatus = current.granted ? current : await Notifications.requestPermissionsAsync();
  return finalStatus.granted;
}

export async function savePushTokenIfAvailable() {
  try {
    const Notifications = await import("expo-notifications");
    if (!Device.isDevice) return null;
    const granted = await requestNotificationAccess();
    if (!granted) return null;
    const token = await Notifications.getExpoPushTokenAsync();
    await setSecureValue("hera-push-token", token.data);
    return token.data;
  } catch {
    return null;
  }
}

export async function scheduleLocalReminder(kind: string, title: string, body: string, seconds: number) {
  try {
    const Notifications = await import("expo-notifications");
    return Notifications.scheduleNotificationAsync({
      content: { title, body, data: { kind } },
      trigger: { seconds, repeats: true } as import("expo-notifications").NotificationTriggerInput,
    });
  } catch {
    return null;
  }
}
