import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { MdSouthEast } from "react-icons/md";
import gsap from "gsap";
import ReactiveDots from "../components/ReactiveDots";
import useReducedMotion from "../hooks/useReducedMotion";
import { URDU_NAME } from "../constants/urduName";
import { whenFontsReady } from "../hooks/whenFontsReady";

const NAME = "Umaid Rather";

// Displacement is in SVG user units (the Nastaliq is drawn at 100 units).
const CALM_SCALE = 3;
const ENTRANCE_SCALE = 30;
const HOVER_SCALE = 16;
const RING_COUNT = 6;
const RING_LIFE = 1.6; // seconds
const RING_GAP = 0.22; // seconds between rings while the pointer moves

/**
 * start: play the entrance (the loader holds this until it hands off).
 * landed: the loader's Urdu name has arrived in the reflection's place.
 * withLoader: the loader delivers the reflection, so the entrance skips it.
 */
export default function Hero({ start = true, landed = true, withLoader }) {
  const sectionRef = useRef(null);
  const reflectionRef = useRef(null);
  const ringsRef = useRef(null);
  const turbulenceRef = useRef(null);
  const displacementRef = useRef(null);
  const dropRef = useRef(null);
  const water = useRef({ entrance: 0, energy: 0, hovering: false });
  const [fontsReady, setFontsReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();
  const ready = fontsReady && start;

  useEffect(() => {
    let cancelled = false;
    whenFontsReady().then(() => !cancelled && setFontsReady(true));
    return () => {
      cancelled = true;
    };
  }, []);

  // One entrance: the verse appears, the waterline draws, the name rises
  // out of it, and the reflection settles as the water calms.
  useGSAP(
    () => {
      if (!ready || reducedMotion) return;
      const timeline = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-verse-line]", {
          autoAlpha: 0,
          y: 18,
          duration: 1,
          stagger: 0.12,
        })
        .from(
          ".hero-waterline",
          { scaleX: 0, duration: 1.1, ease: "power3.inOut" },
          0.4,
        )
        .from(
          "[data-hero-letter]",
          { yPercent: 105, duration: 0.8, stagger: 0.03 },
          0.75,
        )
        .from("[data-hero-meta]", { autoAlpha: 0, y: 10, duration: 0.6 }, 1.5);

      if (!withLoader) {
        water.current.entrance = ENTRANCE_SCALE;
        timeline
          .from(reflectionRef.current, { autoAlpha: 0, duration: 1.2 }, 1.05)
          .to(
            water.current,
            { entrance: 0, duration: 2.4, ease: "power2.out" },
            1.05,
          );
      }
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion, withLoader] },
  );

  // The loader's name touches the water: a splash, two rings, then calm.
  useEffect(() => {
    if (!withLoader || !landed || reducedMotion) return;
    water.current.entrance = ENTRANCE_SCALE;
    const tween = gsap.to(water.current, {
      entrance: 0,
      duration: 2.4,
      ease: "power2.out",
    });
    const [x, y, width, height] = URDU_NAME.viewBox.split(" ").map(Number);
    dropRef.current?.(x + width * 0.62, y + height * 0.58);
    const second = setTimeout(
      () => dropRef.current?.(x + width * 0.36, y + height * 0.62),
      180,
    );
    return () => {
      tween.kill();
      clearTimeout(second);
    };
  }, [withLoader, landed, reducedMotion]);

  // The water. A slow swell at rest; hovering the Urdu makes it wobble and
  // drops rings where the pointer touches. Runs only while on screen.
  useEffect(() => {
    const turbulence = turbulenceRef.current;
    const displacement = displacementRef.current;
    const svg = reflectionRef.current;
    const ringLayer = ringsRef.current;
    const section = sectionRef.current;
    if (!turbulence || !displacement || !svg || !ringLayer) return;

    if (reducedMotion) {
      turbulence.setAttribute("baseFrequency", "0.0016 0.042");
      displacement.setAttribute("scale", String(CALM_SCALE));
      return;
    }

    const state = water.current;
    const circles = Array.from(ringLayer.children);
    const rings = circles.map(() => ({ x: 0, y: 0, born: -Infinity }));
    let nextRing = 0;
    let lastDrop = 0;
    let frame = 0;
    let visible = true;
    let swellPhase = 0;
    let lastTime = 0;

    const dropAt = (x, y) => {
      rings[nextRing] = { x, y, born: performance.now() / 1000 };
      nextRing = (nextRing + 1) % rings.length;
    };
    dropRef.current = dropAt;

    const drop = (event, force = false) => {
      const now = performance.now() / 1000;
      if (!force && now - lastDrop < RING_GAP) return;
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
        matrix.inverse(),
      );
      lastDrop = now;
      dropAt(point.x, point.y);
    };

    const tick = (time) => {
      const t = time / 1000;
      const dt = lastTime ? Math.min(t - lastTime, 0.05) : 0.016;
      lastTime = t;

      // Ease the hover energy in and out so the wobble starts and dies softly.
      const target = state.hovering ? 1 : 0;
      state.energy += (target - state.energy) * Math.min(dt * 3.2, 1);

      // The swell speeds up while the water is disturbed.
      swellPhase += dt * (1 + state.energy * 3.5);
      const fx = 0.0016 + 0.0003 * Math.sin(swellPhase * 0.35);
      const fy =
        0.042 +
        0.007 * Math.sin(swellPhase * 0.6 + 1.3) +
        state.energy * 0.01 * Math.sin(swellPhase * 1.7);
      turbulence.setAttribute("baseFrequency", `${fx} ${fy}`);

      // A back-and-forth wobble on top of the calm displacement.
      const wobble = state.energy * HOVER_SCALE * Math.sin(t * 4.4);
      displacement.setAttribute(
        "scale",
        (CALM_SCALE + state.entrance + wobble).toFixed(2),
      );

      rings.forEach((ring, i) => {
        const age = (t - ring.born) / RING_LIFE;
        const circle = circles[i];
        if (age < 0 || age > 1) {
          circle.setAttribute("opacity", "0");
          return;
        }
        circle.setAttribute("cx", ring.x.toFixed(1));
        circle.setAttribute("cy", ring.y.toFixed(1));
        circle.setAttribute("r", (6 + age * 74).toFixed(1));
        circle.setAttribute("opacity", (0.5 * (1 - age) ** 1.6).toFixed(3));
      });

      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const enter = (event) => {
      state.hovering = true;
      drop(event, true);
    };
    const move = (event) => drop(event);
    const leave = () => {
      state.hovering = false;
    };
    // Touch: a tap drops one ring and a short wobble.
    const press = (event) => {
      if (event.pointerType === "mouse") return;
      drop(event, true);
      state.energy = 1;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(section);
    svg.addEventListener("pointerenter", enter);
    svg.addEventListener("pointermove", move, { passive: true });
    svg.addEventListener("pointerleave", leave);
    svg.addEventListener("pointerdown", press);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      dropRef.current = null;
      svg.removeEventListener("pointerenter", enter);
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("pointerdown", press);
    };
  }, [reducedMotion]);

  const exploreWork = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const work = document.getElementById("work");
    if (!work) return;
    history.pushState(null, "", "#work");
    if (lenis)
      lenis.scrollTo(work, { duration: 0.8, immediate: reducedMotion });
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
      data-ready={ready}
      className="hero relative isolate overflow-hidden"
    >
      <ReactiveDots />

      <div className="hero-stage">
        <blockquote className="hero-verse">
          <p>
            <span data-verse-line>
              But perhaps you hate a thing and it is good, and you love a thing
              that is bad for you.
            </span>{" "}
            <span data-verse-line>And Allāh knows, while you know not.</span>
          </p>
          <cite data-verse-line className="hero-verse-cite">
            Qur’an 2:216
          </cite>
        </blockquote>

        <div className="hero-shore">
          <h1 id="hero-title" className="hero-name">
            <span className="sr-only">{NAME}</span>
            <span aria-hidden="true" className="hero-name-line">
              {Array.from(NAME).map((letter, i) => (
                <span key={i} data-hero-letter>
                  {letter === " " ? " " : letter}
                </span>
              ))}
            </span>
          </h1>
          <div className="hero-waterline" aria-hidden="true" />
        </div>

        <svg
          ref={reflectionRef}
          className="hero-reflection"
          viewBox={URDU_NAME.viewBox}
          data-landed={landed}
          role="img"
          aria-label="Umaid Rather, written in Urdu"
        >
          <defs>
            <filter
              id="lake-ripple"
              x="-10%"
              y="-25%"
              width="120%"
              height="150%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                ref={turbulenceRef}
                type="fractalNoise"
                baseFrequency="0.0016 0.042"
                numOctaves="1"
                seed="11"
                result="swell"
              />
              <feDisplacementMap
                ref={displacementRef}
                in="SourceGraphic"
                in2="swell"
                scale={CALM_SCALE}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
          <g filter="url(#lake-ripple)">
            <g className="hero-urdu">
              {URDU_NAME.strokes.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            <g ref={ringsRef} className="hero-rings">
              {Array.from({ length: RING_COUNT }, (_, i) => (
                <circle key={i} r="0" opacity="0" />
              ))}
            </g>
          </g>
        </svg>
      </div>

      <div className="hero-meta" data-hero-meta>
        <p>Frontend developer in Srinagar, Kashmir</p>
        <a
          href="#work"
          onClick={exploreWork}
          className="group inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Selected work
          <MdSouthEast
            aria-hidden="true"
            focusable="false"
            className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
}
