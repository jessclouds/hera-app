import { siteContent } from "../../content/siteContent";
import { useVideoAvailability } from "../../hooks/useVideoAvailability";
import { DemoFlowPreview } from "./DemoFlowPreview";

type ProductFlowCardProps = {
  flow: (typeof siteContent.demo.flows)[number];
};

function ProductFlowCard({ flow }: ProductFlowCardProps) {
  const { hasVideo, resolvedSrc } = useVideoAvailability(flow.videoSrc);

  return (
    <article className="product-flow-card reveal">
      <div className="product-flow-copy">
        <h3>{flow.title}</h3>
        <p>{flow.value}</p>
        <a className="text-button product-flow-action" href="#live-demo">
          View demo
        </a>
      </div>
      <div className="product-flow-visual">
        {hasVideo ? (
          <video muted loop playsInline controls preload="metadata" src={resolvedSrc} />
        ) : (
          <DemoFlowPreview flowId={flow.id} />
        )}
      </div>
    </article>
  );
}

export function ProductDemoSection() {
  return (
    <section className="section section-compact product-flow-section">
      <div className="shell">
        <div className="section-intro section-intro-center">
          <h2>{siteContent.demo.title}</h2>
          <p>{siteContent.demo.intro}</p>
        </div>
        <div className="product-flow-grid">
          {siteContent.demo.flows.map((flow) => (
            <ProductFlowCard flow={flow} key={flow.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
