import { siteContent } from "../../content/siteContent";
import { assetPath } from "../../utils/assets";

export function LivePrototypeFrame() {
  return (
    <section className="section section-compact live-prototype-section" id="live-demo">
      <div className="shell live-prototype-grid">
        <div className="live-prototype-copy reveal">
          <p className="eyebrow">Live demo</p>
          <h2>{siteContent.product.prototype.title}</h2>
          <p>Try Hera’s actual prototype inside the larger phone frame.</p>
        </div>
        <div className="prototype-phone-frame reveal">
          <iframe
            title="Live Hera app prototype"
            src={assetPath(siteContent.product.prototype.src)}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
