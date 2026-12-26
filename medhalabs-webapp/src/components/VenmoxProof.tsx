import { useState } from "react";
import home from "../assets/proof/venmox-home.jpg";
import research from "../assets/proof/venmox-research.jpg";

const SCREENS = [
  { id: "home", label: "Home", src: home, alt: "Venmox home page with live prices for Bitcoin, Ethereum, Solana, gold and XRP" },
  { id: "research", label: "Research desk", src: research, alt: "Venmox research desk page with live market prices" },
];

/** Real screens from the live site. Pick one to see it larger. */
export const VenmoxProof = () => {
  const [active, setActive] = useState(0);
  const screen = SCREENS[active];

  return (
    <figure className="visual proof-picker screen-picker" data-reveal>
      <img className="screen-shot" key={screen.id} src={screen.src} alt={screen.alt} width={1440} height={900} loading="lazy" />
      <div className="screen-tabs" role="group" aria-label="Choose a screen">
        {SCREENS.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{s.label}</button>
        ))}
      </div>
      <figcaption>The live Venmox site, captured on 26 December 2026.</figcaption>
    </figure>
  );
};
