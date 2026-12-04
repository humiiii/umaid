import { createElement, useRef } from "react";
import AnimatedTextLines from "./AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const AnimatedHeader = ({
  subTitle,
  title,
  text,
  textColor,
  as: headingTag = "h2",
}) => {
  const headerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Reveal the eyebrow and title once the header scrolls into view.
  // The text lines below animate themselves, so they aren't moved twice.
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from("[data-header-reveal]", {
        y: 24,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: headerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={headerRef} className={textColor}>
      <div className="flex flex-col gap-10 pt-16 sm:gap-16">
        <p data-header-reveal className="px-6 text-base font-light md:px-10">
          {subTitle}
        </p>
        <div data-header-reveal className="px-6 md:px-10">
          {createElement(
            headingTag,
            { className: "banner-text-responsive pb-2 uppercase sm:pb-4" },
            title,
          )}
        </div>
      </div>
      <div className="border-t-2 px-6 md:px-10">
        <div className="flex justify-end py-10 sm:py-14">
          <AnimatedTextLines
            className="max-w-[48ch] text-right font-light"
            text={text}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedHeader;
