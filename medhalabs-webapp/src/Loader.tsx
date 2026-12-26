import { useEffect, useRef, type CSSProperties } from "react";
import logo from "./assets/medhalabs_logo.png";

const SHOW_MS = 1500;
const FLY_MS = 650;

/**
 * The opening: the veena's first note. The page is already loaded behind it, so
 * nobody waits for it. It plays once per visit, any tap, key or scroll skips it,
 * and it ends with the logo flying to its place in the header.
 *
 * index.html decides whether it plays, by putting "intro" on <html>.
 */
const Loader = () => {
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const mark = markRef.current;
    if (!mark || !root.classList.contains("intro")) return;

    const shown = Number(mark.firstElementChild?.getAnimations()[0]?.currentTime ?? 0);
    const skips = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    let timer = 0;

    const leave = () => {
      window.clearTimeout(timer);
      skips.forEach((name) => window.removeEventListener(name, leave));
      const goal = document.querySelector(".brand img")?.getBoundingClientRect();
      const from = mark.getBoundingClientRect();
      if (!goal || shown > 3300) {
        root.classList.remove("intro");
        return;
      }
      root.classList.replace("intro", "intro-leaving"); // in one step, or the reveal starts over
      mark
        .animate(
          { transform: `translate(${goal.left - from.left}px, ${goal.top - from.top}px) scale(${goal.width / from.width})` },
          { duration: FLY_MS, easing: "cubic-bezier(0.6, 0, 0.2, 1)", fill: "forwards" },
        )
        .finished.finally(() => root.classList.remove("intro-leaving"));
    };

    timer = window.setTimeout(leave, Math.max(0, SHOW_MS - shown));
    skips.forEach((name) => window.addEventListener(name, leave, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      skips.forEach((name) => window.removeEventListener(name, leave));
    };
  }, []);

  return (
    <div className="intro-screen" aria-hidden="true">
      <div className="intro-curtain" />
      <div className="intro-stage">
        <svg className="intro-waves" viewBox="0 0 640 280">
          {[0, 1, 2, 3, 4].map((wave) => (
            <g key={wave} style={{ "--wave": wave } as CSSProperties}>
              <path d={`M ${246 - wave * 31} ${105 - wave * 9} Q ${213 - wave * 39} 140 ${246 - wave * 31} ${175 + wave * 9}`} />
              <path d={`M ${394 + wave * 31} ${105 - wave * 9} Q ${427 + wave * 39} 140 ${394 + wave * 31} ${175 + wave * 9}`} />
            </g>
          ))}
          <path className="intro-frequency" pathLength="1" d="M250 140 H210 L198 132 L184 168 L170 112 L157 155 L145 125 L134 145 L124 135 L115 140 H20" />
          <path className="intro-frequency" pathLength="1" d="M390 140 H430 L442 132 L456 168 L470 112 L483 155 L495 125 L506 145 L516 135 L525 140 H620" />
        </svg>
        <div className="intro-mark" ref={markRef}>
          <img src={logo} alt="" width="214" height="194" />
          <svg viewBox="0 0 214 194">
            <path d="M86 137 L177 18" pathLength="1" />
          </svg>
        </div>
        <span className="intro-name"><b>medhā</b>labs.</span>
      </div>
    </div>
  );
};

export default Loader;
