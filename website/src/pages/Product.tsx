import { siteContent } from "../content/siteContent";
import { LivePrototypeFrame } from "../components/demo/LivePrototypeFrame";
import { ProductDemoSection } from "../components/demo/ProductDemoSection";
import { PartnershipCTA } from "../components/sections/PartnershipCTA";
import { PageHero } from "../components/ui/PageHero";
import type { RoutePath } from "../content/siteContent";

type ProductProps = {
  navigate: (path: RoutePath) => void;
};

export function Product({ navigate }: ProductProps) {
  return (
    <>
      <PageHero eyebrow={siteContent.product.eyebrow} title={siteContent.product.title} intro={siteContent.product.intro} />
      <ProductDemoSection />
      <LivePrototypeFrame />
      <PartnershipCTA navigate={navigate} />
    </>
  );
}
