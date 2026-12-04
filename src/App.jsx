import { useCallback, useState } from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Words from "./sections/Words";
import ReactLenis from "lenis/react";
import About from "./sections/About";
import Works from "./sections/Works";
import Banner from "./sections/Banner";
import Contact from "./sections/Contact";
import SiteLoader from "./components/SiteLoader";
import { Analytics } from "@vercel/analytics/react";
import useReducedMotion from "./hooks/useReducedMotion";

// The loader plays on every page load, but never with reduced motion.
function shouldPlayLoader() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const App = () => {
  const reducedMotion = useReducedMotion();
  const [withLoader] = useState(shouldPlayLoader);
  const [loading, setLoading] = useState(withLoader);
  const [heroStart, setHeroStart] = useState(!withLoader);
  const handoff = useCallback(() => setHeroStart(true), []);
  const land = useCallback(() => setLoading(false), []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        smoothWheel: !reducedMotion,
      }}
    >
      {loading && <SiteLoader onHandoff={handoff} onLand={land} />}
      <main inert={loading}>
        <Navbar />
        <Hero start={heroStart} landed={!loading} withLoader={withLoader} />
        <Works />
        <Services />
        <About />
        <Words />
        <Banner />
        <Contact />
        <Analytics />
      </main>
    </ReactLenis>
  );
};

export default App;
