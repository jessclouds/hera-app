import type { RoutePath } from "../../content/siteContent";
import { siteContent } from "../../content/siteContent";
import { DemoFlowPreview } from "../demo/DemoFlowPreview";
import { ButtonLink } from "../ui/ButtonLink";
import { SectionIntro } from "../ui/SectionIntro";

type HomeDemoPreviewProps = {
  navigate: (path: RoutePath) => void;
};

export function HomeDemoPreview({ navigate }: HomeDemoPreviewProps) {
  return (
    <section className="section section-compact home-demo-section">
      <div className="shell">
        <SectionIntro title={siteContent.home.demoPreview.title} />
        <div className="home-demo-grid">
          {siteContent.home.demoPreview.cards.map((card) => (
            <article className="home-demo-card reveal" key={card.id}>
              <DemoFlowPreview flowId={card.id} />
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <ButtonLink path="/product" navigate={navigate} variant="ghost">
                  View App Demo
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
