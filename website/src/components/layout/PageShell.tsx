import type { ReactNode } from "react";
import type { RoutePath } from "../../content/siteContent";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

type PageShellProps = {
  children: ReactNode;
  navigate: (path: RoutePath) => void;
  path: RoutePath;
};

export function PageShell({ children, navigate, path }: PageShellProps) {
  return (
    <>
      <Navbar navigate={navigate} path={path} />
      <main>{children}</main>
      <Footer navigate={navigate} />
    </>
  );
}
