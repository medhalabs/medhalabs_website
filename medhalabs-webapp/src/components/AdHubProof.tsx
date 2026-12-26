import { useState } from "react";

const BUDGET = 75000;
const PLATFORMS = ["Facebook and Instagram", "WhatsApp", "Google", "YouTube"];
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Stage = "draft" | "paused" | "live";
const LABEL: Record<Stage, string> = { draft: "Draft", paused: "Waiting for approval", live: "Approved" };

/** A small working copy of iSwot AdHub: choose platforms, publish paused, then approve. */
export const AdHubProof = () => {
  const [on, setOn] = useState([true, true, true, false]);
  const [stage, setStage] = useState<Stage>("draft");

  const count = on.filter(Boolean).length;
  const share = BUDGET / count;
  const places = count === 1 ? "1 platform" : `${count} platforms`;

  const toggle = (i: number) => {
    if (on[i] && count === 1) return; // an ad has to run somewhere
    setOn(on.map((was, n) => (n === i ? !was : was)));
  };

  const [message, button, next] = {
    draft: [`Publishing puts the ad on ${places}, paused.`, `Publish paused to ${places}`, "paused"],
    paused: [`On ${places} and paused. Spent so far: ₹0.`, "Approve and launch", "live"],
    live: [`Approved. The ad goes live on ${places}.`, "Start again", "draft"],
  }[stage] as [string, string, Stage];

  return (
    <figure className="visual" data-reveal>
      <div className="ledger-demo adhub-demo">
        <p className="ledger-bar">
          <b>iSwot AdHub</b>
          <span>Example data</span>
        </p>
        <div className="adhub-ad">
          <svg viewBox="0 0 400 300" role="img" aria-label="Example ad picture: a cup of chai">
            <rect width="400" height="300" fill="#b45309" />
            <circle cx="200" cy="150" r="128" fill="#d97706" />
            <g fill="none" stroke="#fef3c7" strokeWidth="7" strokeLinecap="round">
              <path d="M170 96c-12-12 12-20 0-34M200 96c-12-12 12-20 0-34M230 96c-12-12 12-20 0-34" />
            </g>
            <path d="M138 116h124l-16 116a14 14 0 0 1-14 12h-64a14 14 0 0 1-14-12z" fill="#7c2d12" />
            <ellipse cx="200" cy="116" rx="62" ry="13" fill="#fde68a" />
            <path d="M143 152h114l-3 20H146z" fill="#9a3412" />
          </svg>
          <b>Ginger chai sampler</b>
          <p>Six blends, one box. Free delivery this week.</p>
          <span className={`adhub-stage is-${stage}`}>{LABEL[stage]}</span>
        </div>
        <div className="ledger-panel">
          <p className="adhub-total">Budget <b>{rupees(BUDGET)}</b></p>
          <ul className="adhub-split">
            {PLATFORMS.map((name, i) => (
              <li key={name}>
                <button type="button" role="switch" aria-checked={on[i]} disabled={stage !== "draft"} onClick={() => toggle(i)}>
                  <i aria-hidden="true" />
                  <span>{name}</span>
                  <b>{on[i] ? rupees(share) : "Off"}</b>
                </button>
              </li>
            ))}
          </ul>
          <p className="ledger-check" role="status">{message}</p>
          <button type="button" className={stage === "paused" ? "button" : "ledger-drop"} onClick={() => setStage(next)}>
            {button}
          </button>
        </div>
      </div>
      <figcaption>A working example with an invented ad and budget, not iSwot’s results.</figcaption>
    </figure>
  );
};
