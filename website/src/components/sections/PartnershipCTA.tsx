import type { RoutePath } from "../../content/siteContent";
import { siteContent } from "../../content/siteContent";
import { ButtonLink } from "../ui/ButtonLink";

type PartnershipCTAProps = {
  navigate: (path: RoutePath) => void;
};

export function PartnershipCTA({ navigate }: PartnershipCTAProps) {
  const cta = siteContent.home.partnership;

  return (
    <section className="section section-compact partnership-section" id="partner">
      <div className="shell partnership-card reveal">
        <div>
          <p className="eyebrow">Partnerships</p>
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
        </div>
        <div className="button-row">
          <ButtonLink href={cta.primaryCta.href} variant="primary">
            {cta.primaryCta.label}
          </ButtonLink>
          <ButtonLink path={cta.secondaryCta.path} navigate={navigate} variant="secondary">
            {cta.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
