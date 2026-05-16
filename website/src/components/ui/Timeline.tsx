type TimelineProps = {
  steps: string[];
};

export function Timeline({ steps }: TimelineProps) {
  return (
    <ol className="timeline">
      {steps.map((step, index) => (
        <li key={step} className="reveal">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <p>{step}</p>
        </li>
      ))}
    </ol>
  );
}
