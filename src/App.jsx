import ErrorBoundary from "./components/ErrorBoundary";
import Nav from "./components/Nav";
import { Cursor, Intro, usePanelSpotlight, useSmoothScroll } from "./components/motion";
import Hero from "./components/Hero";
import Work from "./components/Work";
import SplitTest from "./components/SplitTest";
import Anatomy from "./components/Anatomy";
import Method from "./components/Method";
import Services from "./components/Services";
import About from "./components/About";
import Faq from "./components/Faq";
import Contact from "./components/Contact";

const App = () => {
  useSmoothScroll();
  usePanelSpotlight();
  return (
  <ErrorBoundary>
    <Intro />
    <Cursor />
    <a
      href="#work"
      // Smooth scrolling takes over anchor clicks, so move keyboard focus by hand.
      onClick={() => document.getElementById("work")?.focus({ preventScroll: true })}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-acid focus:px-4 focus:py-2 focus:text-black"
    >
      Skip to work
    </a>
    <div className="grain" aria-hidden="true" />
    <Nav />
    <main>
      <Hero />
      <Work />
      <SplitTest />
      <Anatomy />
      <Method />
      <Services />
      <About />
      <Faq />
    </main>
    <Contact />
  </ErrorBoundary>
  );
};

export default App;
