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

const App = () => {
  const reducedMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [heroStart, setHeroStart] = useState(false);
  const revealHero = useCallback(() => setHeroStart(true), []);
  const finishLoading = useCallback(() => {
    setHeroStart(true);
    setIsReady(true);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        smoothWheel: !reducedMotion,
      }}
    >
      {!isReady && (
        <SiteLoader onReveal={revealHero} onComplete={finishLoading} />
      )}
      <main inert={!isReady}>
        <Navbar />
        <Hero start={heroStart} />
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
