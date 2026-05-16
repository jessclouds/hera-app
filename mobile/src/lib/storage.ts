import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

export const safeAsyncStorage = {
  getItem: async (key: string) => {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch {
      // Static export and very restricted storage environments should not crash.
    }
  },
  removeItem: async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // Static export and very restricted storage environments should not crash.
    }
  },
};

export async function getJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await safeAsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function setJSON<T>(key: string, value: T): Promise<void> {
  await safeAsyncStorage.setItem(key, JSON.stringify(value));
}

export async function removeLocalValue(key: string): Promise<void> {
  await safeAsyncStorage.removeItem(key);
}

export async function setSecureValue(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch {
    await safeAsyncStorage.setItem(`secure:${key}`, value);
  }
}

export async function getSecureValue(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    return safeAsyncStorage.getItem(`secure:${key}`);
  }
}

export async function deleteSecureValue(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch {
    await safeAsyncStorage.removeItem(`secure:${key}`);
  }
}
