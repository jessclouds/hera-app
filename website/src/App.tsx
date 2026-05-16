import { useEffect } from "react";
import { PageShell } from "./components/layout/PageShell";
import { siteContent, type RoutePath } from "./content/siteContent";
import { useClientRouter } from "./hooks/useClientRouter";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { Home } from "./pages/Home";
import { Product } from "./pages/Product";
import { Team } from "./pages/Team";

const routeTitles: Record<RoutePath, string> = {
  "/": siteContent.seo.title,
  "/product": `Product Demo | ${siteContent.seo.title}`,
  "/team": `Team | ${siteContent.seo.title}`,
};

function App() {
  const { path, navigate } = useClientRouter();
  useScrollReveal(path);

  useEffect(() => {
    document.title = routeTitles[path];
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    description?.setAttribute("content", siteContent.seo.description);
  }, [path]);

  const page = {
    "/": <Home navigate={navigate} />,
    "/product": <Product navigate={navigate} />,
    "/team": <Team />,
  }[path];

  return (
    <PageShell navigate={navigate} path={path}>
      {page}
    </PageShell>
  );
}

export default App;
