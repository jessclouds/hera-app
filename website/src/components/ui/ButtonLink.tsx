import type { ReactNode } from "react";
import type { ButtonVariant, RoutePath } from "../../content/siteContent";
import { RouterLink } from "./RouterLink";

type ButtonLinkProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  path?: RoutePath;
  navigate?: (path: RoutePath) => void;
  variant?: ButtonVariant;
};

export function ButtonLink({
  children,
  className = "",
  href,
  path,
  navigate,
  variant = "primary",
}: ButtonLinkProps) {
  const composedClassName = `btn btn-${variant} ${className}`.trim();

  if (path && navigate) {
    return (
      <RouterLink className={composedClassName} path={path} navigate={navigate}>
        {children}
      </RouterLink>
    );
  }

  return (
    <a className={composedClassName} href={href}>
      {children}
    </a>
  );
}
