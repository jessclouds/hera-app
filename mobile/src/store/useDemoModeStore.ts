import { create } from "zustand";

type DemoModeState = {
  enabled: boolean;
  setDemoMode: (enabled: boolean) => void;
};

export const useDemoModeStore = create<DemoModeState>((set) => ({
  enabled: true,
  setDemoMode: (enabled) => set({ enabled }),
}));
