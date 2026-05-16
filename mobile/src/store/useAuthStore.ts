import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { safeAsyncStorage } from "@/lib/storage";
import { sendMagicLink, signOutFromBackend } from "@/services/authService";

type AuthState = {
  userId?: string;
  email?: string;
  isGuest: boolean;
  isSignedIn: boolean;
  authMessage?: string;
  continueAsGuest: () => void;
  requestMagicLink: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isGuest: false,
      isSignedIn: false,
      continueAsGuest: () =>
        set({
          userId: "demo-user",
          email: undefined,
          isGuest: true,
          isSignedIn: true,
          authMessage: "Demo mode is using local storage only.",
        }),
      requestMagicLink: async (email) => {
        await sendMagicLink(email);
        set({
          userId: "email-demo-user",
          email,
          isGuest: false,
          isSignedIn: true,
          authMessage: "Magic-link flow is ready. In demo mode you are signed in locally.",
        });
      },
      signOut: async () => {
        await signOutFromBackend();
        set({ userId: undefined, email: undefined, isGuest: false, isSignedIn: false });
      },
    }),
    {
      name: "hera-mobile-auth-v1",
      storage: createJSONStorage(() => safeAsyncStorage),
    },
  ),
);
