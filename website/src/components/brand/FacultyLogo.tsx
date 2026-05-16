import { useState } from "react";
import { assetPath } from "../../utils/assets";

type FacultyLogoProps = {
  className?: string;
  label: string;
  src: string;
};

export function FacultyLogo({ className = "", label, src }: FacultyLogoProps) {
  const [hasLogo, setHasLogo] = useState(true);

  return (
    <div className={`faculty-logo ${className}`.trim()}>
      {hasLogo ? (
        <img src={assetPath(src)} alt={label} onError={() => setHasLogo(false)} />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}
