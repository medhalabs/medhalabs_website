import React, { useEffect, useRef, useState } from "react";
import logo from "./assets/medhalabs_logo.png";

const LOADER_MS = 2800;
const EXIT_MS = 650;

type LoaderProps = {
  onComplete: () => void;
};

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      completeRef.current();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    let frame = 0;
    let exitTimer: number | undefined;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / LOADER_MS) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        exitTimer = window.setTimeout(() => completeRef.current(), EXIT_MS);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className={`loader-screen${exiting ? " loader-screen--exit" : ""}`}
      aria-hidden={exiting}
      role="status"
      aria-label="Loading Medhā Labs"
    >
      <div className="loader-resonance" aria-hidden="true">
        <div className="loader-stage">
          <div className="loader-halo" />
          <svg className="loader-waves" viewBox="0 0 640 280" fill="none">
            {[0, 1, 2, 3, 4].map((wave) => (
              <g key={wave} style={{ "--wave": wave } as React.CSSProperties}>
                <path d={`M ${246 - wave * 31} ${105 - wave * 9} Q ${213 - wave * 39} 140 ${246 - wave * 31} ${175 + wave * 9}`} />
                <path d={`M ${394 + wave * 31} ${105 - wave * 9} Q ${427 + wave * 39} 140 ${394 + wave * 31} ${175 + wave * 9}`} />
              </g>
            ))}
            <path className="loader-frequency" d="M20 140 H115 L124 135 L134 145 L145 125 L157 155 L170 112 L184 168 L198 132 L210 140 H250 M390 140 H430 L442 132 L456 168 L470 112 L483 155 L495 125 L506 145 L516 135 L525 140 H620" />
          </svg>
          <div className="loader-mark">
            <img src={logo} alt="" className="loader-logo" loading="eager" />
            <svg className="loader-string" viewBox="0 0 214 194" fill="none">
              <path d="M86 137 L177 18" pathLength="1" />
            </svg>
          </div>
        </div>
        <div className="loader-signature">
          <span className="loader-wordmark"><span>medhā</span>labs.</span>
          <span className="loader-tagline">Intelligence · Innovation · Impact</span>
        </div>
      </div>
      <div className="loader-progress" aria-hidden="true">
        <div className="loader-progress-meta">
          <span> tuning in<span className="loader-status-dot">.</span></span>
          <span className="loader-progress-num">{String(progress).padStart(2, "0")}<span>%</span></span>
        </div>
        <div className="loader-progress-track">
          <div className="loader-progress-fill" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
    </div>
  );
};

export default Loader;
