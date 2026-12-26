import hero from "./assets/proof/hero.jpg";
import tray from "./assets/proof/tray.jpg";
import lean from "./assets/proof/lean.jpg";
import bends from "./assets/proof/bends.jpg";
import step from "./assets/proof/step.jpg";
import scan from "./assets/proof/scan.jpg";
import held from "./assets/proof/held.jpg";

/*
 * Real hand sketches supplied by Encore Sheet Metal, and the drawings the
 * software made from them with no correction. Geometry is the software's own
 * output; only the colours are ours. Source: encore_drawing_proof.html,
 * test of 6 December 2026.
 */

type Label = { x: number; y: number; text: string };

export type Proof = {
  id: string;
  title: string;
  photo: string;
  /** Background that carries the paper colour to the edges. */
  paper: string;
  alt: string;
  size: number[];
  points: number[][];
  lengths: Label[];
  angles: Label[];
  /** The coloured side of the sheet, where the sketch marks one. */
  side?: { from: number[]; to: number[]; mark: number[] };
};

export const PROOFS: Proof[] = [
  {
    id: "hero",
    title: "Stepped profile with a hook",
    photo: hero,
    paper: "#adaca9",
    alt: "Photo of a hand-drawn stepped profile marked 10, 50, 155 and 170, with an arrow for the coloured side",
    size: [860,656],
    points: [[130.1,183.2],[111.7,201.6],[111.7,167.2],[218.3,167.2],[218.3,50.4]],
    lengths: [{"x":133.7,"y":205.1,"text":"10"},{"x":93.7,"y":184.4,"text":"50"},{"x":165,"y":185.2,"text":"155"},{"x":248.3,"y":108.8,"text":"170"}],
    angles: [{"x":104.8,"y":218.2,"text":"45°"},{"x":99,"y":154.5,"text":"90°"},{"x":231,"y":180,"text":"90°"}],
    side: {"from":[186.9,108.8],"to":[210.7,108.8],"mark":[176.7,108.8]},
  },
  {
    id: "tray",
    title: "Tray with a hooked edge",
    photo: tray,
    paper: "#c7cace",
    alt: "Hand sketch of a tray profile with a kicked-out leg and a small hook",
    size: [756,384],
    points: [[43.8,71.7],[43.8,147.3],[157.1,147.3],[157.1,121.3],[206.2,92.9],[181.1,86.2]],
    lengths: [{"x":13.8,"y":109.5,"text":"200"},{"x":100.5,"y":165.3,"text":"300"},{"x":175.1,"y":134.3,"text":"30"},{"x":202.9,"y":115.6,"text":"150"},{"x":198.3,"y":72.2,"text":"10"}],
    angles: [{"x":31.1,"y":160,"text":"90°"},{"x":169.9,"y":160,"text":"90°"},{"x":141.5,"y":112.3,"text":"120°"},{"x":224,"y":90.6,"text":"45°"}],
    side: {"from":[100.5,116.9],"to":[100.5,140.7],"mark":[100.5,106.7]},
  },
  {
    id: "lean",
    title: "Upstand leaning 3°",
    photo: lean,
    paper: "#c2c1bd",
    alt: "Hand sketch of a wide tray with a 3 degree lean on the upstand",
    size: [752,652],
    points: [[45.2,71.6],[43.8,98.9],[206.2,98.9],[206.2,124.9],[193.2,147.4]],
    lengths: [{"x":14.6,"y":83.7,"text":"100"},{"x":125,"y":80.9,"text":"595"},{"x":224.2,"y":111.9,"text":"50"},{"x":215.3,"y":145.1,"text":"10"}],
    angles: [{"x":30.7,"y":111.3,"text":"87°"},{"x":218.9,"y":86.1,"text":"90°"},{"x":179.2,"y":117.6,"text":"150°"}],
    side: {"from":[76.3,68.5],"to":[76.3,92.3],"mark":[76.3,58.3]},
  },
  {
    id: "bends",
    title: "Four slight bends",
    photo: bends,
    paper: "#bab5ad",
    alt: "Hand sketch of a narrow profile with four slight bends",
    size: [676,768],
    points: [[136,8.3],[114,46.4],[114,90.4],[136,128.6],[136,172.6],[114,210.7]],
    lengths: [{"x":109.4,"y":18.4,"text":"10"},{"x":96,"y":68.4,"text":"50"},{"x":109.4,"y":118.5,"text":"10"},{"x":154,"y":150.6,"text":"50"},{"x":140.6,"y":200.6,"text":"10"}],
    angles: [{"x":141,"y":53.7,"text":"150°"},{"x":141,"y":83.2,"text":"150°"},{"x":109,"y":135.8,"text":"150°"},{"x":109,"y":165.3,"text":"150°"}],
    side: {"from":[160.1,27.3],"to":[139.5,15.4],"mark":[168.9,32.4]},
  },
  {
    id: "step",
    title: "Double step in blue pen",
    photo: step,
    paper: "#918d8c",
    alt: "Hand sketch in blue pen of a stepped profile",
    size: [764,584],
    points: [[43.8,158.2],[108.8,158.2],[108.8,60.8],[206.2,60.8],[206.2,93.3]],
    lengths: [{"x":76.3,"y":176.2,"text":"100"},{"x":78.8,"y":109.5,"text":"150"},{"x":157.5,"y":42.8,"text":"150"},{"x":224.2,"y":77,"text":"50"}],
    angles: [{"x":121.5,"y":170.9,"text":"90°"},{"x":96,"y":48.1,"text":"90°"},{"x":218.9,"y":48.1,"text":"90°"}],
  },
  {
    id: "scan",
    title: "Scanned from a lined pad",
    photo: scan,
    paper: "#ffffff",
    alt: "Scanned hand sketch of an upstand, a flat and a short drop",
    size: [572,292],
    points: [[43.8,68.4],[43.8,124.6],[206.2,124.6],[206.2,150.6]],
    lengths: [{"x":25.8,"y":96.5,"text":"90"},{"x":125,"y":142.6,"text":"260"},{"x":224.2,"y":137.6,"text":"40"}],
    angles: [{"x":31.1,"y":137.3,"text":"90°"},{"x":218.9,"y":111.9,"text":"90°"}],
    side: {"from":[125,94.2],"to":[125,118],"mark":[125,84]},
  },
];

export const HELD = {
  photo: held,
  paper: "#c5bfb3",
  alt: "Blurred hand sketch on lined paper with crowded numbers in one corner",
  reason: "…the angled stroke inside the profile appears to be a slash or mark, not a segment.",
};
