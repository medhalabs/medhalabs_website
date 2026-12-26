import { useEffect, useRef, useState } from "react";
import { mountLine, type LineControl } from "./engine";

// Same order as the scenes in engine.ts.
const FIELDS = [
  { field: "Finance", built: "Venmox, a live trading desk" },
  { field: "Advertising", built: "SmartLED, which counts who looked at the ad" },
  { field: "Education", built: "Medhā EduCore, for admissions, attendance and fees" },
  { field: "Manufacturing", built: "A drawing reader for Encore Sheet Metal" },
  { field: "Retail", built: "Billinator, for GST bills and stock" },
];

const LineCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controlRef = useRef<LineControl>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    const control = mountLine(canvasRef.current, { onScene: setActive });
    controlRef.current = control;
    return control.stop;
  }, []);

  return (
    <figure className="fold">
      <canvas
        ref={canvasRef}
        className="fold-canvas line-canvas"
        role="img"
        aria-label="Animation: one line becomes a price chart, an LED advertising truck, a school register, folded sheet metal and a GST bill."
      />
      <figcaption className="line-caption">
        <div className="line-fields" role="group" aria-label="Choose a field">
          {FIELDS.map((f, i) => (
            <button key={f.field} type="button" aria-pressed={i === active} onClick={() => controlRef.current?.show(i)}>
              {f.field}
            </button>
          ))}
        </div>
        <p>{FIELDS[active].built}</p>
      </figcaption>
    </figure>
  );
};

export default LineCanvas;
