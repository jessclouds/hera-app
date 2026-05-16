import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className={`shell page-hero-grid ${children ? "" : "page-hero-single"}`.trim()}>
        <div className="page-hero-copy reveal">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {intro ? <p>{intro}</p> : null}
        </div>
        {children ? <div className="page-hero-aside reveal">{children}</div> : null}
      </div>
    </section>
  );
}
