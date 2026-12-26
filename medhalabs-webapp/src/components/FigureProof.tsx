import { useState } from "react";
import awf from "../assets/logos/awf.png";
import { cents, FIGURES, ORDERS } from "../figures";

/** A small working copy of AWF Analytics: pick a figure, see the records behind it. */
export const FigureProof = () => {
  const [active, setActive] = useState(1);
  const [dropped, setDropped] = useState(false);

  const figure = FIGURES[active];
  const rows = ORDERS.filter(figure.uses);
  const left = dropped ? rows[0] : undefined;
  const kept = rows.filter((o) => o !== left);
  const card = figure.result(rows);
  const result = figure.result(kept);
  const same = card === result;

  const pick = (i: number) => {
    setActive(i);
    setDropped(false);
  };

  return (
    <figure className="visual" data-reveal>
      <div className="ledger-demo">
        <p className="ledger-bar">
          <img src={awf} alt="AWF Sheetmetal" width="164" height="118" loading="lazy" />
          <b>AWF Analytics</b>
          <span>Example data</span>
        </p>
        <div className="ledger-cards" role="group" aria-label="Choose a figure">
          {FIGURES.map((f, i) => (
            <button key={f.name} type="button" aria-pressed={i === active} onClick={() => pick(i)}>
              <small>{f.name}</small>
              <b>{f.result(ORDERS.filter(f.uses))}</b>
            </button>
          ))}
        </div>
        <div className="ledger-panel">
          <p className="ledger-formula">{figure.formula}</p>
          <div className="ledger-sum">
            {figure.parts?.(kept).map(([label, value], i) => (
              <span key={label} className="ledger-part">
                {i > 0 && <i>÷</i>}
                <span><small>{label}</small><b>{value}</b></span>
              </span>
            ))}
            <span className="ledger-part">
              {figure.parts && <i>=</i>}
              <span><small>Result</small><b>{result}</b></span>
            </span>
          </div>
          <p className={`ledger-check${same ? "" : " is-off"}`} role="status">
            {same
              ? `✓ Matches the card (${card}). Worked out again from the ${kept.length === 1 ? "record" : `${kept.length} records`} below.`
              : `Doesn’t match. The card shows ${card}, but these records give ${result}.`}
          </p>
          <div className="ledger-rows">
            <table>
              <thead>
                <tr><th>Order</th><th>Created</th><th>Status</th><th>Total</th></tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id} className={o === left ? "is-out" : ""}>
                    <td>{o.id}</td>
                    <td>{o.day}</td>
                    <td>{figure.counts?.(o) && <em aria-label="Counts">✓</em>}{o.status}</td>
                    <td>{cents(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="ledger-drop" onClick={() => setDropped(!dropped)}>
            {dropped ? "Put the order back" : "Leave one order out"}
          </button>
        </div>
      </div>
      <figcaption>A working copy with invented orders, so no client data is shown.</figcaption>
    </figure>
  );
};
