import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { URDU_NAME } from "../constants/urduName";
import { whenFontsReady } from "../hooks/whenFontsReady";

/**
 * The opening: عمید راتھر is written onto the page right to left, then
 * glides down into its place as the hero's reflection and touches the water.
 *
 * onHandoff: the hero should start its entrance (the flight begins).
 * onLand: the name has arrived; remove the loader.
 */
export default function SiteLoader({ onHandoff, onLand }) {
  const rootRef = useRef(null);
  const nameRef = useRef(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      let cancelled = false;
      lenis?.stop();
      const strokes = gsap.utils.toArray(".loader-stroke");

      // Trace each letter's outline in writing order, then let the ink fill.
      const writing = gsap
        .timeline()
        .to(strokes, {
          strokeDashoffset: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power1.inOut",
        })
        .to(
          strokes,
          { fillOpacity: 1, duration: 0.4, stagger: 0.05, ease: "power1.out" },
          0.45,
        )
        .to(strokes, { strokeOpacity: 0, duration: 0.35 }, ">-0.15");

      const finish = () => {
        if (cancelled) return;
        lenis?.start();
        onLand();
      };

      // Measure where the hero's reflection sits and fly there, while the
      // paper behind turns transparent to reveal the hero's entrance.
      const fly = () => {
        if (cancelled) return;
        const target = document.querySelector(".hero-reflection");
        const name = nameRef.current;
        if (!target || !name) return finish();
        const to = target.getBoundingClientRect();
        const from = name.getBoundingClientRect();
        name.dataset.flying = "true";
        gsap
          .timeline({ onComplete: finish })
          .to(name, {
            x: to.left - from.left,
            y: to.top - from.top,
            scale: to.width / from.width,
            transformOrigin: "0 0",
            duration: 1.05,
            ease: "power3.inOut",
          })
          .to(
            rootRef.current,
            {
              backgroundColor: "rgba(242, 243, 241, 0)",
              duration: 0.85,
              ease: "power2.inOut",
            },
            0.05,
          );
      };

      Promise.all([writing.then(), whenFontsReady()]).then(() => {
        if (cancelled) return;
        onHandoff();
        // Two frames so the hero has laid out its starting state.
        requestAnimationFrame(() => requestAnimationFrame(fly));
      });

      return () => {
        cancelled = true;
        lenis?.start();
      };
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role="status"
      className="site-loader"
      style={{ backgroundColor: "rgb(242, 243, 241)" }}
    >
      <span className="sr-only">Loading Umaid Rather’s portfolio</span>
      <svg
        ref={nameRef}
        className="loader-name"
        viewBox={URDU_NAME.viewBox}
        aria-hidden="true"
      >
        {URDU_NAME.strokes.map((d, i) => (
          <path key={i} d={d} pathLength="1" className="loader-stroke" />
        ))}
      </svg>
    </div>
  );
}
