/* Drawn examples of what each system does. The values are illustrative. */

const BARS = [
  { label: "North", value: 14 },
  { label: "West", value: 9 },
  { label: "South", value: 6 },
  { label: "East", value: 3 },
];

export const AnswerVisual = () => (
  <figure className="visual" data-reveal>
    <div className="visual-stage visual-answer">
      <p className="ask">Which deliveries ran late last month?</p>
      <pre className="query"><code>{`SELECT area, COUNT(*)
FROM deliveries
WHERE delivered_at > due_at
GROUP BY area`}</code></pre>
      <ul className="bars">
        {BARS.map((bar, i) => (
          <li key={bar.label}>
            <span>{bar.label}</span>
            <i style={{ width: `${(bar.value / 14) * 100}%`, transitionDelay: `${0.5 + i * 0.12}s` }} />
            <b>{bar.value}</b>
          </li>
        ))}
      </ul>
    </div>
    <figcaption>Illustration with example data</figcaption>
  </figure>
);

const VIEWERS = [
  { x: 58, y: 176, s: 1.05, looking: true },
  { x: 118, y: 160, s: 0.86, looking: true },
  { x: 392, y: 160, s: 0.84, looking: false },
  { x: 438, y: 178, s: 1.08, looking: true },
  { x: 488, y: 164, s: 0.92, looking: true },
];

export const StreetVisual = () => (
  <figure className="visual" data-reveal>
    <div className="visual-stage visual-street">
      <svg viewBox="0 0 520 300" role="img" aria-label="An LED advertising truck on a street, with the people looking at it outlined and counted">
        <defs>
          <linearGradient id="led" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c8ff00" />
            <stop offset="1" stopColor="#3fd0b8" />
          </linearGradient>
        </defs>
        <path className="road" d="M0 262 H520 M0 292 H520" />
        <path className="lane" d="M20 277 H500" />
        <g className="truck">
          <rect x="168" y="96" width="148" height="122" rx="5" className="truck-body" />
          <rect x="177" y="105" width="130" height="92" rx="2" fill="url(#led)" className="truck-screen" />
          <path d="M316 146 H344 L360 178 V218 H316 Z" className="truck-body" />
          <path d="M322 153 H341 L351 176 H322 Z" className="truck-glass" />
          <circle cx="202" cy="222" r="15" className="wheel" />
          <circle cx="330" cy="222" r="15" className="wheel" />
        </g>
        {VIEWERS.map((v, i) => (
          <g key={v.x} transform={`translate(${v.x} ${v.y}) scale(${v.s})`}>
            <circle cx="0" cy="0" r="9" className="person" />
            <path d="M-13 58 V28 C-13 18 -7 14 0 14 C7 14 13 18 13 28 V58 Z" className="person" />
            {v.looking && (
              <rect x="-20" y="-16" width="40" height="80" rx="3" className="box" style={{ transitionDelay: `${0.4 + i * 0.18}s` }} pathLength={1} />
            )}
          </g>
        ))}
      </svg>
      <p className="count"><b>4</b> people looking now</p>
    </div>
    <figcaption>Illustration with an example count</figcaption>
  </figure>
);
