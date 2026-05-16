type SoftGradientOrbProps = {
  className?: string;
};

export function SoftGradientOrb({ className = "" }: SoftGradientOrbProps) {
  return <div className={`soft-gradient-veil ${className}`.trim()} aria-hidden="true" />;
}
