import { useEffect, useRef } from "react";

const REST = "M0 40 C400 40 800 40 1200 40";

/** A veena string between sections. It rings when it comes into view, or when touched. */
const StringRule = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const path = pathRef.current;
    if (!box || !path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = 0;
    const ring = (now: number) => {
      const t = (now - started) / 1000;
      const fade = Math.min(1, t / 0.06) * Math.exp(-t * 2);
      if (fade < 0.004 && t > 0.2) {
        path.setAttribute("d", REST);
        frame = 0;
        return;
      }
      const main = 34 * fade * Math.cos(t * 36);
      const over = 12 * fade * Math.cos(t * 67);
      path.setAttribute("d", `M0 40 C400 ${40 + main + over} 800 ${40 + main - over} 1200 40`);
      frame = requestAnimationFrame(ring);
    };
    const pluck = () => {
      started = performance.now();
      if (!frame) frame = requestAnimationFrame(ring);
    };

    const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && pluck(), {
      threshold: 0.6,
    });
    seen.observe(box);
    box.addEventListener("pointerenter", pluck);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      box.removeEventListener("pointerenter", pluck);
    };
  }, []);

  return (
    <div className="string-rule" ref={boxRef} aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
        <path ref={pathRef} d={REST} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
};

export default StringRule;
