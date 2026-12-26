import { useState } from "react";
import { HELD, PROOFS, type Proof } from "../proof";

/** Frame the drawing closely, so its labels stay readable at any size. */
const frame = (proof: Proof) => {
  const spots: [number, number, number][] = [
    ...proof.points.map(([x, y]): [number, number, number] => [x, y, 6]),
    ...[...proof.lengths, ...proof.angles].map((l): [number, number, number] => [l.x, l.y, 15]),
  ];
  if (proof.side) spots.push([proof.side.mark[0], proof.side.mark[1], 13]);
  const left = Math.min(...spots.map(([x, , r]) => x - r));
  const top = Math.min(...spots.map(([, y, r]) => y - r));
  const right = Math.max(...spots.map(([x, , r]) => x + r));
  const bottom = Math.max(...spots.map(([, y, r]) => y + r));
  return [left, top, right - left, bottom - top].map(Math.round).join(" ");
};

/** Arrowhead at the end of the line that points to the coloured side. */
const arrow = ({ from, to }: { from: number[]; to: number[] }) => {
  const size = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const ux = (to[0] - from[0]) / size;
  const uy = (to[1] - from[1]) / size;
  const base = [to[0] - ux * 8, to[1] - uy * 8];
  return [to, [base[0] - uy * 4.2, base[1] + ux * 4.2], [base[0] + uy * 4.2, base[1] - ux * 4.2]]
    .map((p) => p.map((n) => n.toFixed(1)).join(","))
    .join(" ");
};

/** The software's drawing, exactly as it came out, in our colours. */
export const ProofDrawing = ({ proof }: { proof: Proof }) => (
  <svg
    className="proof-drawing"
    viewBox={frame(proof)}
    role="img"
    aria-label={`Drawing made by the software. Lengths in millimetres: ${proof.lengths.map((l) => l.text).join(", ")}.`}
  >
    <polyline points={proof.points.map((p) => p.join(",")).join(" ")} pathLength={1} />
    <g className="proof-marks">
      {proof.points.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3.4} />
      ))}
      {proof.lengths.map((l) => (
        <text key={`${l.x}-${l.y}`} x={l.x} y={l.y} className="proof-length">{l.text}</text>
      ))}
      {proof.angles.map((l) => (
        <text key={`${l.x}-${l.y}`} x={l.x} y={l.y} className="proof-angle">{l.text}</text>
      ))}
      {proof.side && (
        <g className="proof-side">
          <line x1={proof.side.from[0]} y1={proof.side.from[1]} x2={proof.side.to[0]} y2={proof.side.to[1]} />
          <polygon points={arrow(proof.side)} />
          <circle cx={proof.side.mark[0]} cy={proof.side.mark[1]} r={10} />
          <text x={proof.side.mark[0]} y={proof.side.mark[1]}>C</text>
        </g>
      )}
    </g>
  </svg>
);

export const ProofPair = ({ proof }: { proof: Proof }) => (
  <div className="proof-pair">
    <img src={proof.photo} alt={proof.alt} width={proof.size[0]} height={proof.size[1]} style={{ background: proof.paper }} loading="lazy" />
    <ProofDrawing proof={proof} />
  </div>
);

/** Pick a real sketch and watch its drawing come out. */
export const ProofPicker = () => {
  const [active, setActive] = useState(0);
  const proof = PROOFS[active];

  return (
    <figure className="visual proof-picker" data-reveal>
      <ProofPair key={proof.id} proof={proof} />
      <div className="proof-tabs" role="group" aria-label="Choose a sketch">
        {PROOFS.map((p, i) => (
          <button key={p.id} type="button" aria-pressed={i === active} aria-label={p.title} onClick={() => setActive(i)}>
            <img src={p.photo} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <figcaption>Encore’s own sketches, and the drawings our software made from them. Nobody corrected these.</figcaption>
    </figure>
  );
};

export const ProofGallery = () => (
  <ul className="wrap proof-gallery">
    {PROOFS.map((proof) => (
      <li key={proof.id} data-reveal>
        <ProofPair proof={proof} />
        <p>
          <b>{proof.title}.</b> {proof.lengths.map((l) => l.text).join(", ")}
        </p>
      </li>
    ))}
    <li data-reveal>
      <div className="proof-pair">
        <img src={HELD.photo} alt={HELD.alt} style={{ background: HELD.paper }} loading="lazy" />
        <div className="proof-held">
          <b>Held for a person</b>
          <q>{HELD.reason}</q>
        </div>
      </div>
      <p>
        <b>When it is unsure, it says why.</b> The words are the software’s own.
      </p>
    </li>
  </ul>
);
