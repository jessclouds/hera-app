import { useState } from "react";
import { siteContent } from "../../content/siteContent";
import { assetPath } from "../../utils/assets";

type HeraLogoProps = {
  className?: string;
};

export function HeraLogo({ className = "" }: HeraLogoProps) {
  const logoOptions = [siteContent.brand.preferredLogo, siteContent.brand.logo];
  const [logoIndex, setLogoIndex] = useState(0);
  const logo = logoOptions[logoIndex] ?? siteContent.brand.logo;

  return (
    <img
      className={className}
      src={assetPath(logo)}
      alt="Hera"
      onError={() => setLogoIndex((current) => Math.min(current + 1, logoOptions.length - 1))}
    />
  );
}
