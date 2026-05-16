import type { RoutePath } from "../content/siteContent";
import { siteContent } from "../content/siteContent";
import { HeraLogo } from "../components/brand/HeraLogo";
import { ReadMoreCards } from "../components/recognition/ReadMoreCards";
import { BroughtToYou } from "../components/sections/BroughtToYou";
import { HomeDemoPreview } from "../components/sections/HomeDemoPreview";
import { PartnershipCTA } from "../components/sections/PartnershipCTA";
import { ButtonLink } from "../components/ui/ButtonLink";
import { AnimatedBackground } from "../components/visuals/AnimatedBackground";
import { assetPath } from "../utils/assets";

type PageProps = {
  navigate: (path: RoutePath) => void;
};

export function Home({ navigate }: PageProps) {
  const hero = siteContent.home.hero;

  return (
    <>
      <section className="home-hero">
        <AnimatedBackground />
        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <HeraLogo className="hero-logo" />
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 aria-label={hero.headline}>
              {hero.headlineParts.map((part, index) => (
                <span key={part}>
                  {part}
                  {index < hero.headlineParts.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p>{hero.subheadline}</p>
            <div className="button-row">
              <ButtonLink path={hero.primaryCta.path} navigate={navigate} variant="primary">
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-illustration-card" aria-label="Mother and baby Hera illustration">
              <div className="hero-illustration-orb" aria-hidden="true" />
              <img
                src={assetPath("/illustrations/mother-baby-line-transparent.png")}
                alt="Line illustration of a mother holding a baby"
              />
            </div>
          </div>
        </div>
      </section>

      <BroughtToYou />
      <ReadMoreCards />
      <HomeDemoPreview navigate={navigate} />
      <PartnershipCTA navigate={navigate} />
    </>
  );
}
