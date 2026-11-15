import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { MdSouthEast } from "react-icons/md";
import gsap from "gsap";
import ReactiveDots from "../components/ReactiveDots";
import useReducedMotion from "../hooks/useReducedMotion";

export default function Hero({ start }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();

  useGSAP(
    () => {
      if (!start || reducedMotion) return;
      gsap.from("[data-hero-word]", {
        yPercent: 100,
        duration: 0.65,
        stagger: 0.045,
        ease: "power3.out",
      });
      gsap.from("[data-hero-detail]", {
        y: 12,
        opacity: 0,
        duration: 0.5,
        stagger: 0.035,
        ease: "power3.out",
      });
    },
    {
      scope: sectionRef,
      dependencies: [start, reducedMotion],
      revertOnUpdate: true,
    },
  );

  const exploreWork = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const work = document.getElementById("work");
    if (!work) return;
    history.pushState(null, "", "#work");
    if (lenis)
      lenis.scrollTo(work, { duration: 0.65, immediate: reducedMotion });
    else
      work.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
    work.focus({ preventScroll: true });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="hero-section hero-lucas relative isolate min-h-svh overflow-hidden px-6 pt-8 pb-10 md:px-10 md:pt-10"
    >
      <ReactiveDots />
      <div className="relative z-10">
        <div className="hero-role-block">
          <p
            data-hero-detail
            className="mb-5 text-sm leading-relaxed font-light text-black/60 md:text-base"
          >
            Allah is the best of planners.{" "}
            <span className="whitespace-nowrap">{`{ QUR'AN 3:54 }`}</span>
          </p>
          <h1 id="hero-title" className="hero-role-heading">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-word className="block">
                FRONTEND
              </span>
            </span>{" "}
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-word className="block">
                DEVELOPER
              </span>
            </span>
          </h1>
        </div>

        <blockquote data-hero-detail className="hero-passage">
          <p>
            But perhaps you hate a thing and it is good, and you love a thing
            that is bad for you.{" "}
            <span className="text-black">
              And Allāh knows, while you know not.
            </span>
          </p>
          <cite className="hero-passage-cite not-italic">{`{ QUR'AN 2:216 }`}</cite>
        </blockquote>
        <div data-hero-detail className="hero-contact-strip">
          <div className="space-y-2">
            <p className="text-sm font-light text-black/55">M. Umaid Rather</p>
            <a
              href="mailto:muhammadumaid6@gmail.com"
              className="hero-email hover:text-gold w-fit text-base font-light break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              muhammadumaid6@gmail.com
            </a>
          </div>
          <a
            href="#work"
            aria-label="View selected work"
            onClick={exploreWork}
            className="hero-work-link group inline-flex min-h-11 items-center gap-10 text-base focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>Selected work</span>
            <MdSouthEast
              aria-hidden="true"
              focusable="false"
              className="text-gold size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
