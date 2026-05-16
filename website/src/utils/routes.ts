import type { RoutePath } from "../content/siteContent";

const base = import.meta.env.BASE_URL || "/";

function normalizedBase() {
  if (base === "/" || base === "") {
    return "/";
  }

  return base.endsWith("/") ? base : `${base}/`;
}

export function stripBasePath(pathname: string) {
  const appBase = normalizedBase();

  if (appBase === "/") {
    return pathname;
  }

  const trimmedBase = appBase.replace(/\/$/, "");

  if (pathname === trimmedBase) {
    return "/";
  }

  if (pathname.startsWith(`${trimmedBase}/`)) {
    return pathname.slice(trimmedBase.length) || "/";
  }

  return pathname;
}

export function routeHref(path: RoutePath) {
  const appBase = normalizedBase();

  if (appBase === "/") {
    return path;
  }

  return path === "/" ? appBase : `${appBase}${path.replace(/^\//, "")}`;
}
