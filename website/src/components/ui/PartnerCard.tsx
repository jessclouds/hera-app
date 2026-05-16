type PartnerCardProps = {
  title: string;
  helps: string;
  reason: string;
  pilot: string;
};

export function PartnerCard({ title, helps, reason, pilot }: PartnerCardProps) {
  return (
    <article className="partner-card reveal">
      <span>{title}</span>
      <h3>{helps}</h3>
      <p>{reason}</p>
      <small>{pilot}</small>
    </article>
  );
}
