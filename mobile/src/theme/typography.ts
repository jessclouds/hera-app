import { TextStyle } from "react-native";

export const typography = {
  headingFamily: "Georgia",
  bodyFamily: "System",
  h1: {
    fontFamily: "Georgia",
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -1.2,
    fontWeight: "700",
  } satisfies TextStyle,
  h2: {
    fontFamily: "Georgia",
    fontSize: 24,
    lineHeight: 29,
    letterSpacing: -0.8,
    fontWeight: "700",
  } satisfies TextStyle,
  h3: {
    fontFamily: "Georgia",
    fontSize: 19,
    lineHeight: 24,
    letterSpacing: -0.4,
    fontWeight: "700",
  } satisfies TextStyle,
  body: {
    fontSize: 15,
    lineHeight: 22,
  } satisfies TextStyle,
  small: {
    fontSize: 12,
    lineHeight: 17,
  } satisfies TextStyle,
  kicker: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "800",
    letterSpacing: 0.7,
    textTransform: "uppercase",
  } satisfies TextStyle,
};
