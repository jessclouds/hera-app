import { Image, ImageStyle, StyleProp, StyleSheet } from "react-native";

type HeraLogoProps = {
  size?: number;
  showWordmark?: boolean;
  style?: StyleProp<ImageStyle>;
};

const fullLogo = require("../../../assets/branding/hera-logo-1024.png");
const iconLogo = require("../../../assets/branding/icon.png");

export function HeraLogo({ size = 96, showWordmark = true, style }: HeraLogoProps) {
  return (
    <Image
      accessibilityIgnoresInvertColors
      accessibilityLabel="Hera"
      resizeMode="contain"
      source={showWordmark ? fullLogo : iconLogo}
      style={[styles.logo, { width: size, height: size }, style]}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: "center",
  },
});
