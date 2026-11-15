import { Icon } from "@iconify/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

const Marquee = ({
  items,
  className = "text-white bg-black",
  icon = "mdi:star-four-points",
  iconClassName = "",
  separatorIcon: SeparatorIcon,
  reverse = false,
  speed = 1.3,
  decorative = false,
  href,
  label,
}) => {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const TrackWrapper = href ? "a" : "div";

  useEffect(() => {
    if (reducedMotion) {
      gsap.set(trackRef.current, { xPercent: 0 });
      return;
    }
    const animation = gsap.fromTo(
      trackRef.current,
      { xPercent: reverse ? -50 : 0 },
      {
        xPercent: reverse ? 0 : -50,
        duration: 30 / speed,
        repeat: -1,
        ease: "none",
      },
    );
    animationRef.current = animation;
    return () => {
      animation.kill();
      animationRef.current = null;
    };
  }, [items, reverse, speed, reducedMotion]);

  useEffect(() => {
    if (focused) animationRef.current?.pause();
    else animationRef.current?.resume();
  }, [focused, reducedMotion, items, reverse, speed]);

  const line = (duplicate = false) => (
    <div
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center ${reducedMotion ? "flex-wrap justify-center gap-y-3" : ""}`}
    >
      {items.map((text, index) => (
        <span
          key={index}
          className={
            reducedMotion
              ? "mx-3 flex items-center text-lg"
              : "mx-4 flex items-center px-8"
          }
        >
          <span className={reducedMotion ? "mr-5" : "mr-12"}>{text}</span>
          {SeparatorIcon ? (
            <SeparatorIcon
              aria-hidden="true"
              focusable="false"
              className={iconClassName}
            />
          ) : (
            <Icon aria-hidden="true" icon={icon} className={iconClassName} />
          )}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee-text-responsive relative flex min-h-20 w-full items-center overflow-hidden font-light whitespace-nowrap uppercase md:min-h-[100px] ${className}`}
    >
      <TrackWrapper
        href={href}
        aria-label={label}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex w-full overflow-hidden py-5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-black"
      >
        <div
          ref={trackRef}
          aria-hidden={decorative || undefined}
          className={`marquee-track flex w-max shrink-0 ${reducedMotion ? "mx-auto w-full" : ""}`}
        >
          {line()}
          {!reducedMotion && (
            <>
              {line(true)}
              {line(true)}
              {line(true)}
            </>
          )}
        </div>
      </TrackWrapper>
    </div>
  );
};

export default Marquee;
