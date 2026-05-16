import { useState } from "react";
import type { RoutePath } from "../../content/siteContent";
import { siteContent } from "../../content/siteContent";
import { HeraLogo } from "../brand/HeraLogo";
import { RouterLink } from "../ui/RouterLink";

type NavbarProps = {
  navigate: (path: RoutePath) => void;
  path: RoutePath;
};

export function Navbar({ navigate, path }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  function navigateAndClose(nextPath: RoutePath) {
    setIsOpen(false);
    navigate(nextPath);
  }

  return (
    <header className="navbar-wrap">
      <nav className="navbar shell" aria-label="Primary navigation">
        <RouterLink className="brand-link" path="/" navigate={navigateAndClose} aria-label="Hera home">
          <HeraLogo />
        </RouterLink>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-menu ${isOpen ? "is-open" : ""}`}>
          <div className="nav-links">
            {siteContent.nav.map((item) => (
              <RouterLink
                className={item.path === path ? "is-active" : ""}
                key={item.path}
                path={item.path}
                navigate={navigateAndClose}
              >
                {item.label}
              </RouterLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
