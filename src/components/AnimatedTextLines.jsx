import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

// Splits text on "\n" and reveals the lines one after another on scroll.
const AnimatedTextLines = ({ text, className = "" }) => {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from(containerRef.current.children, {
        y: 24,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    {
      scope: containerRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={`reading-copy ${className}`}>
      {text
        .split("\n")
        .filter((line) => line.trim())
        .map((line, index) => (
          <span key={index} className="block">
            {line}
          </span>
        ))}
    </div>
  );
};

export default AnimatedTextLines;
