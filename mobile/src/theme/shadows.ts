import { Platform, ViewStyle } from "react-native";

export const shadows = {
  soft: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#7f495a",
      shadowOpacity: 0.13,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 14 },
    },
    android: { elevation: 5 },
    default: {},
  }),
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#7f495a",
      shadowOpacity: 0.09,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
    },
    android: { elevation: 3 },
    default: {},
  }),
};
