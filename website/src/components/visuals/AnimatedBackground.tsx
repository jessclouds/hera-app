import { FloatingHearts } from "./FloatingHearts";
import { SoftGradientOrb } from "./SoftGradientOrb";

export function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      <SoftGradientOrb />
      <FloatingHearts />
    </div>
  );
}
