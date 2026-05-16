import { useState } from "react";
import { assetPath } from "../../utils/assets";

type FacultyLogoProps = {
  className?: string;
  label: string;
  src: string;
};

export function FacultyLogo({ className = "", label, src }: FacultyLogoProps) {
  const [hasLogo, setHasLogo] = useState(true);
  const logoModifier = label.toLowerCase().includes("medicine")
    ? "faculty-logo--medicine"
    : label.toLowerCase().includes("computing")
      ? "faculty-logo--computing"
      : "";

  return (
    <div className={`faculty-logo ${logoModifier} ${className}`.trim()}>
      {hasLogo ? (
        <img src={assetPath(src)} alt={label} onError={() => setHasLogo(false)} />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}
