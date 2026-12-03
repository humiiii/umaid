import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.to(sectionRef.current, {
        scale: 0.95,
        transformOrigin: "center bottom",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom bottom",
          end: "bottom 20%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      gsap.from("[data-about-reveal]", {
        y: 28,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 82%",
          once: true,
          fastScrollEnd: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );
  return (
    <section
      ref={sectionRef}
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="text-primary overflow-hidden rounded-4xl bg-black px-6 py-16 md:px-10 md:py-24"
    >
      <div className="mb-10 flex items-center justify-between border-b border-white/25 pb-5 text-sm md:mb-16">
        <p className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="bg-gold h-1.5 w-1.5 rounded-full"
          />
          About me
        </p>
        <span className="hidden font-light text-white/50 sm:inline">
          Beyond the interface
        </span>
      </div>
      <div
        ref={contentRef}
        className="mx-auto grid max-w-[72rem] items-start gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12"
      >
        <div>
          <h2
            id="about-title"
            data-about-reveal
            className="max-w-[14ch] text-[clamp(2.8rem,5.6vw,5.75rem)] leading-[1.02] font-light tracking-[-0.045em]"
          >
            Developer by craft.
            <br />
            <span className="text-gold">Athlete at heart.</span>
          </h2>
          <div
            data-about-reveal
            className="mt-8 max-w-[60ch] space-y-5 text-base leading-relaxed font-light text-white/70 md:mt-10 md:text-lg"
          >
            <p>
              I build interfaces with React and Next.js, with a careful eye for
              detail and a love for bringing them to life through motion.
            </p>
            <p>
              My internship at IIT Madras sharpened that craft. Away from the
              screen, skiing, football, and cricket have taught me the same
              things I bring to my work: focus, patience, and the value of a
              good team.
            </p>
          </div>
          <dl
            data-about-reveal
            className="mt-10 grid gap-6 border-t border-white/20 pt-6 text-base leading-relaxed font-light sm:grid-cols-2 lg:mt-12"
          >
            <div>
              <dt className="mb-2 text-xs tracking-widest text-white/45 uppercase">
                Foundation
              </dt>
              <dd>
                Tyndale Biscoe School
                <br />
                Cluster University Srinagar
              </dd>
            </div>
            <div>
              <dt className="mb-2 text-xs tracking-widest text-white/45 uppercase">
                Beyond code
              </dt>
              <dd>
                Gold Medal in Advanced Skiing
                <br />
                Football &amp; cricket championships
              </dd>
            </div>
          </dl>
        </div>
        <figure
          data-about-reveal
          className="w-full max-w-[28rem] lg:justify-self-end"
        >
          <img
            width="1200"
            height="1600"
            className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_62%]"
            src="/images/me.webp"
            alt="Portrait of M. Umaid Rather beside a lake"
            loading="lazy"
          />
          <figcaption className="mt-4 flex justify-between gap-4 text-sm font-light text-white/50">
            <span>M. Umaid Rather</span>
            <span>A moment outside.</span>
          </figcaption>
        </figure>
      </div>
      <blockquote className="mx-auto mt-12 flex max-w-[72rem] flex-col gap-3 border-t border-white/20 pt-6 font-light text-white/55 md:mt-16 md:flex-row md:items-baseline md:justify-between">
        <p className="max-w-[60ch] text-base leading-relaxed">
          “I took the one less traveled by, and that has made all the
          difference.”
        </p>
        <cite className="shrink-0 text-sm not-italic">Robert Frost</cite>
      </blockquote>
    </section>
  );
};

export default About;
