import { siteContent } from "../../content/siteContent";
import { FacultyLogo } from "../brand/FacultyLogo";

export function BroughtToYou() {
  return (
    <section className="section section-compact brought-section">
      <div className="shell brought-card reveal">
        <p>{siteContent.home.nusBox.text}</p>
        <div className="brought-logos" aria-label="NUS faculties">
          {siteContent.home.nusBox.logos.map((logo) => (
            <FacultyLogo key={logo.label} label={logo.label} src={logo.src} />
          ))}
        </div>
      </div>
    </section>
  );
}
