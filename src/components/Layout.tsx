import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import ErrorBoundary from "./ErrorBoundary";
import Navbar from "./Navbar";

const StarsCanvas = lazy(() => import("./canvas/StarCanvas"));

const Layout = ({ children }: { children: ReactNode }) => {
  // The hero is opaque and fills the first screen, so stars are not visible until the page scrolls.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);

  useEffect(() => {
    const onScroll = () => setScrolled(true);
    window.addEventListener("scroll", onScroll, { once: true, passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sections render after the browser has already tried to jump to the URL hash.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="relative z-0">
      <Navbar />
      {children}
      {scrolled && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
};

export default Layout;
