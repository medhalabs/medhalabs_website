import { useEffect, type FC } from "react";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import StringRule from "./components/StringRule";
import CosmicBackground from "./CosmicBackground";
import Loader from "./Loader";
import AiDevelopment from "./pages/AiDevelopment";
import AwfAnalytics from "./pages/AwfAnalytics";
import Home from "./pages/Home";
import IswotAdHub from "./pages/IswotAdHub";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import SheetMetal from "./pages/SheetMetal";
import WebDevelopment from "./pages/WebDevelopment";
import { normalisePath } from "./routes";

const PAGES: Record<string, FC> = {
  "/": Home,
  "/ai-for-sheet-metal/": SheetMetal,
  "/awf-analytics/": AwfAnalytics,
  "/iswot-adhub/": IswotAdHub,
  "/ai-development/": AiDevelopment,
  "/web-development-bangalore/": WebDevelopment,
  "/privacy/": Privacy,
};

/** Bring each block in once, the first time it is seen. */
const useReveal = () => {
  useEffect(() => {
    const blocks = [...document.querySelectorAll("[data-reveal]")];
    let next = 0;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // Include anything above it that a fast scroll or a jump link skipped.
          for (const last = blocks.indexOf(entry.target); next <= last; next++) {
            blocks[next].classList.add("is-in");
            seen.unobserve(blocks[next]);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    blocks.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
};

const App = ({ path }: { path: string }) => {
  useReveal();
  const Page = PAGES[normalisePath(path)] ?? NotFound;

  return (
    <>
      {Page === Home && <Loader />}
      <CosmicBackground />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Page />
        {Page !== NotFound && Page !== Privacy && (
          <>
            <StringRule />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default App;
