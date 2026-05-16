import { useCallback, useEffect, useMemo, useState } from "react";
import type { RoutePath } from "../content/siteContent";
import { routeHref, stripBasePath } from "../utils/routes";

const routes = new Set<RoutePath>([
  "/",
  "/product",
  "/team",
]);

function normalizePath(pathname: string): RoutePath {
  const cleanPath = stripBasePath(pathname).replace(/\/+$/, "") || "/";

  if (routes.has(cleanPath as RoutePath)) {
    return cleanPath as RoutePath;
  }

  return "/";
}

export function useClientRouter() {
  const [path, setPath] = useState<RoutePath>(() => {
    const redirect = new URLSearchParams(window.location.search).get("redirect");
    const initialPath = redirect ? normalizePath(redirect) : normalizePath(window.location.pathname);

    if (redirect) {
      window.history.replaceState({}, "", routeHref(initialPath));
    }

    return initialPath;
  });

  const navigate = useCallback((nextPath: RoutePath) => {
    if (nextPath === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.history.pushState({}, "", routeHref(nextPath));
    setPath(nextPath);
  }, [path]);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [path]);

  return useMemo(() => ({ path, navigate }), [path, navigate]);
}
