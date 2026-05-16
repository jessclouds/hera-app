type SectionIntroProps = {
  align?: "left" | "center";
  eyebrow?: string;
  title: string;
  body?: string;
};

export function SectionIntro({ align = "center", eyebrow, title, body }: SectionIntroProps) {
  return (
    <div className={`section-intro section-intro-${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}
