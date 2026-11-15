import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useReducedMotion from "../hooks/useReducedMotion";
import { useLenis } from "lenis/react";

export default function SiteLoader({ onReveal, onComplete }) {
  const root = useRef(null);
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();
  useGSAP(
    () => {
      lenis?.stop();
      const finish = () => {
        lenis?.start();
        onComplete();
      };
      if (reducedMotion) {
        gsap.to(root.current, {
          opacity: 0,
          duration: 0.15,
          onStart: onReveal,
          onComplete: finish,
        });
        return () => lenis?.start();
      }
      gsap
        .timeline({ onComplete: finish })
        .from(
          "[data-loader-meta]",
          { opacity: 0, y: 8, duration: 0.45, stagger: 0.06 },
          0.1,
        )
        .fromTo(
          ".loader-letter",
          { yPercent: 115, rotate: 5 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.65,
            stagger: 0.035,
            ease: "power3.out",
          },
          0.15,
        )
        .fromTo(
          ".loader-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power3.inOut" },
          0.25,
        )
        .to(
          ".loader-letter",
          { yPercent: -115, duration: 0.45, stagger: 0.018, ease: "power3.in" },
          1.5,
        )
        .to("[data-loader-meta]", { opacity: 0, duration: 0.2 }, 1.6)
        .call(onReveal, [], 1.7)
        .to(
          root.current,
          { yPercent: -100, duration: 0.8, ease: "power3.inOut" },
          1.7,
        );
      return () => lenis?.start();
    },
    {
      scope: root,
      dependencies: [reducedMotion, onReveal, onComplete, lenis],
      revertOnUpdate: true,
    },
  );
  return (
    <div
      ref={root}
      role="status"
      aria-label="Preparing the portfolio"
      className="site-loader text-primary fixed inset-0 z-[999] flex flex-col justify-between overflow-hidden bg-black px-6 py-8 md:px-10 md:py-10"
    >
      <div
        aria-hidden="true"
        data-loader-meta
        className="flex justify-between gap-6 text-xs tracking-widest uppercase"
      >
        <span>Personal portfolio</span>
        <span>Design &amp; development</span>
      </div>
      <div aria-hidden="true">
        <div className="flex justify-center overflow-hidden pb-3 text-[clamp(3.5rem,15vw,16rem)] leading-none font-light tracking-[-0.06em]">
          {Array.from("M. UMAID").map((letter, i) => (
            <span
              key={i}
              className={`loader-letter inline-block ${letter === " " ? "w-[0.22em]" : ""}`}
            >
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
        </div>
        <div className="loader-rule bg-gold mt-6 h-px origin-left" />
      </div>
      <div
        aria-hidden="true"
        data-loader-meta
        className="flex flex-wrap justify-between gap-4 text-sm font-light text-white/50"
      >
        <span>Interfaces / Motion / Code</span>
        <span>A little precision. A little personality.</span>
      </div>
    </div>
  );
}
