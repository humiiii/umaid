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
  start = false,
  withScrollTrigger = false,
  as: headingTag = "h2",
}) => {
  const headerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  useGSAP(
    () => {
      if (reducedMotion || (!start && !withScrollTrigger)) return;
      gsap.from(headerRef.current, {
        y: 24,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger:
          withScrollTrigger && !start
            ? { trigger: headerRef.current, start: "top 85%", once: true }
            : undefined,
      });
    },
    {
      scope: headerRef,
      dependencies: [start, withScrollTrigger, reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={headerRef} className={textColor}>
      <div className="flex flex-col gap-10 pt-16 sm:gap-16">
        <p className="px-6 text-base font-light md:px-10">{subTitle}</p>
        <div className="px-6 md:px-10">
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
