import type { RoutePath } from "../../content/siteContent";
import { siteContent } from "../../content/siteContent";
import { HeraLogo } from "../brand/HeraLogo";
import { RouterLink } from "../ui/RouterLink";

type FooterProps = {
  navigate: (path: RoutePath) => void;
};

export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <RouterLink className="footer-brand" path="/" navigate={navigate} aria-label="Hera home">
            <HeraLogo />
          </RouterLink>
          <p>{siteContent.footer.tagline}</p>
        </div>
        <nav aria-label="Footer navigation">
          {siteContent.footer.links.map((link) => (
            <RouterLink key={link.path} path={link.path} navigate={navigate}>
              {link.label}
            </RouterLink>
          ))}
        </nav>
        <div className="footer-contact">
          <span>Partnership inquiries</span>
          <a href={`mailto:${siteContent.brand.email}`}>{siteContent.brand.email}</a>
        </div>
      </div>
    </footer>
  );
}
