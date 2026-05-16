import { siteContent } from "../content/siteContent";
import { PageHero } from "../components/ui/PageHero";
import { TeamGrid } from "../components/team/TeamGrid";

export function Team() {
  return (
    <>
      <PageHero eyebrow={siteContent.team.eyebrow} title={siteContent.team.name} intro={siteContent.team.description} />
      <section className="section section-compact team-grid-section">
        <TeamGrid />
      </section>
    </>
  );
}
