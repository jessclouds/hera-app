import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import type { RoutePath } from "../../content/siteContent";
import { routeHref } from "../../utils/routes";

type RouterLinkProps = {
  children: ReactNode;
  className?: string;
  path: RoutePath;
  navigate: (path: RoutePath) => void;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">;

export function RouterLink({ children, className, path, navigate, ...rest }: RouterLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    navigate(path);
  }

  return (
    <a className={className} href={routeHref(path)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
