import { useEffect, useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

// An on-demand 2D grid: it stops drawing as soon as the dots settle.
export default function ReactiveDots() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas.parentElement;
    const context = canvas.getContext("2d");
    if (!context) return;
    let dots = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let lastTime = 0;
    const pointer = { x: 0, y: 0, active: false };
    const spacing = 48;
    const radius = 145;

    const draw = (time = 0) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const step = lastTime ? Math.min((time - lastTime) / 16.667, 2) : 1;
      lastTime = time;
      context.clearRect(0, 0, width, height);
      let moving = false;
      for (const dot of dots) {
        const dx = dot.homeX - pointer.x;
        const dy = dot.homeY - pointer.y;
        const distance = Math.hypot(dx, dy);
        const influence =
          pointer.active && !reducedMotion
            ? Math.max(0, 1 - distance / radius) ** 2
            : 0;
        const force = influence * 26;
        const targetX =
          dot.homeX + (distance > 0 ? (dx / distance) * force : 0);
        const targetY =
          dot.homeY + (distance > 0 ? (dy / distance) * force : 0);
        const blend = 1 - Math.exp(-0.19 * step);
        dot.x += (targetX - dot.x) * blend;
        dot.y += (targetY - dot.y) * blend;
        if (Math.abs(targetX - dot.x) + Math.abs(targetY - dot.y) > 0.025)
          moving = true;
        context.beginPath();
        context.arc(dot.x, dot.y, 1.05 + influence * 0.65, 0, Math.PI * 2);
        // Lake slate, darkening as the pointer pushes the dots aside.
        context.fillStyle = `rgba(46, 58, 64, ${0.34 + influence * 0.4})`;
        context.fill();
      }
      if (moving) frame = requestAnimationFrame(draw);
      else lastTime = 0;
    };
    const wake = () => {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const bounds = surface.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      dots = [];
      for (let y = 24.5; y < height; y += spacing) {
        for (let x = 24.5; x < width; x += spacing) {
          dots.push({ homeX: x, homeY: y, x, y });
        }
      }
      pointer.active = false;
      lastTime = 0;
      cancelAnimationFrame(frame);
      frame = 0;
      draw();
    };
    const move = (event) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      const bounds = surface.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
      wake();
    };
    const reset = () => {
      pointer.active = false;
      wake();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(surface);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        pointer.active = false;
        lastTime = 0;
      }
    });
    intersectionObserver.observe(surface);
    surface.addEventListener("pointermove", move, { passive: true });
    surface.addEventListener("pointerleave", reset);
    surface.addEventListener("pointercancel", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", reset);
      surface.removeEventListener("pointercancel", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-dots pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
