import { siteContent } from "../../content/siteContent";
import { SectionIntro } from "../ui/SectionIntro";

export function ReadMoreCards() {
  return (
    <section className="section section-compact read-more-section">
      <div className="shell">
        <SectionIntro title={siteContent.home.readMore.title} body={siteContent.home.readMore.subtitle} />
        <div className="read-more-grid">
          {siteContent.home.readMore.articles.map((article) => (
            <a className="read-card reveal" href={article.href} key={article.href} target="_blank" rel="noreferrer">
              <span>{article.label}</span>
              <h3>{article.title}</h3>
              <strong aria-hidden="true">↗</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
