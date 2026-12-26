import { useEffect, useRef, useState } from "react";
import { mountFold, type FoldStage } from "./engine";

const STEPS = ["Sketch", "Read", "Measure", "Fold"];

const FoldCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState<FoldStage>(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    return mountFold(canvasRef.current, { onStage: setStage });
  }, []);

  return (
    <figure className="fold">
      <canvas
        ref={canvasRef}
        className="fold-canvas"
        role="img"
        aria-label="Animation: a hand-drawn flashing sketch is read, measured, and folded into sheet metal."
      />
      <figcaption className="fold-caption">
        <ol className="fold-steps" aria-hidden="true">
          {STEPS.map((step, i) => (
            <li key={step} className={i === stage ? "is-on" : i < stage ? "is-done" : ""}>
              {step}
            </li>
          ))}
        </ol>
        <span className="fold-note">Illustration. Drag the metal to turn it.</span>
      </figcaption>
    </figure>
  );
};

export default FoldCanvas;
