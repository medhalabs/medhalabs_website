import type { ReactNode } from "react";
import LineCanvas from "../line/LineCanvas";
import StringRule from "../components/StringRule";
import Timeline from "../components/Timeline";
import { AdHubProof } from "../components/AdHubProof";
import { FigureProof } from "../components/FigureProof";
import { ProofPicker } from "../components/SketchProof";
import { VenmoxProof } from "../components/VenmoxProof";
import { StreetVisual } from "../components/WorkVisuals";
import { CLIENTS, MORE_WORK, PRINCIPLES, PRODUCTS, SERVICES } from "../content";

type Feature = {
  field: string;
  client: string;
  title: string;
  text: string;
  detail: string;
  link?: { href: string; label: string };
  visual: ReactNode;
};

const FEATURES: Feature[] = [
  {
    field: "Finance",
    client: "Venmox Fintech, Bengaluru",
    title: "A live trading desk, in the browser.",
    text: "We built the whole platform: live option chains with Greeks, order flow, derivatives data and a paper trading account for members, plus sign-in, billing and a staff panel behind it.",
    detail: "On 26 December 2026 we checked 300 random options against the exchange’s own figures. Delta matched to within 0.0001 on every one. Built with Next.js, FastAPI, PostgreSQL and Docker.",
    link: { href: "https://venmoxfintec.com/", label: "Visit the live site" },
    visual: <VenmoxProof />,
  },
  {
    field: "Business analytics",
    client: "AWF Sheetmetal, Australia",
    title: "Doubt a number? Click it.",
    text: "AWF Analytics shows orders, production, deliveries and quotes on nine role-based dashboards. Click a figure and it lists the records behind it, works the number out again and says whether the two agree.",
    detail: "On 26 December 2026 we tested 77 figures on a copy of order data from Encore Sheet Metal, whose dashboards run on the same software. All 267 checks that had records to work from agreed.",
    link: { href: "/awf-analytics/", label: "See the test and how we measured it" },
    visual: <FigureProof />,
  },
  {
    field: "Marketing",
    client: "iSwot Tech",
    title: "One ad, many platforms. No spend until you approve.",
    text: "iSwot AdHub is one workspace for Facebook, Instagram, WhatsApp, Google and YouTube ads. Write an ad once, split the budget and publish it paused. It starts spending only when someone approves it.",
    detail: "Ask how the ads are doing in plain English and it answers from the account’s own data. It runs on AdMedha, our own ad platform. Built with Next.js, FastAPI, PostgreSQL and Gemini.",
    link: { href: "/iswot-adhub/", label: "Try the full demo" },
    visual: <AdHubProof />,
  },
  {
    field: "Advertising",
    client: "Nivon Technologies, Bengaluru",
    title: "Counting who really looked at the ad.",
    text: "SmartLED Command Center measures the audience of LED advertising vehicles using a vision model we fine-tuned on 128 GB of Indian road footage. It also runs the live fleet map, campaign schedule and proof-of-performance reports.",
    detail: "Built with YOLO, ONNX, ByteTrack, FastAPI, Next.js and Docker.",
    visual: <StreetVisual />,
  },
  {
    field: "Manufacturing",
    client: "Encore Sheet Metal, Australia",
    title: "A drawing goes in. Production data comes out.",
    text: "Someone photographs a handwritten roofing or flashing profile. The AI works out the shape, matches it to Encore’s master catalogue, takes off the measurements and fills in the production template.",
    detail: "Tested on 40 of Encore’s own sketches. It read every length correctly in the 34 it drew, and 30 of the 36 suitable sketches came out fully right with nobody correcting them.",
    link: { href: "/ai-for-sheet-metal/#results", label: "See the test and how we measured it" },
    visual: <ProofPicker />,
  },
];

const Home = () => (
  <>
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1><span>You bring the problem.</span> <span>We ship the product.</span></h1>
          <p className="lead">
            Medhā Labs turns problems into working products, in any field. So far that means a trading
            desk, school software, GST billing, and ad trucks that count their own audience.
          </p>
          <div className="actions">
            <a href="#contact" className="button">Start a project</a>
            <a href="#projects" className="text-link">See what we’ve built</a>
          </div>
        </div>
        <LineCanvas />
      </div>
    </section>

    <section className="section" id="products">
      <div className="wrap section-head" data-reveal>
        <h2>Products with our name on them</h2>
        <p className="lead">
          We make and run our own, for billing, support, schools and advertising.
        </p>
      </div>
      <ul className="wrap products">
        {PRODUCTS.map((p) => (
          <li key={p.name} className={p.live ? "" : "is-upcoming"} data-reveal>
            <span className="product-icon">
              {p.icon ? <img src={p.icon} alt="" loading="lazy" /> : <span className="product-mark" aria-hidden="true">M</span>}
            </span>
            <h3>{p.link ? <a href={p.link} target="_blank" rel="noopener">{p.name}</a> : p.name}</h3>
            <p>{p.text}</p>
            <p className="product-status">{p.status}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="clients" id="clients" aria-label="Clients">
      <div className="wrap" data-reveal>
        <h2 className="quiet">Businesses we’ve built for</h2>
        <ul>
          {CLIENTS.map((client) => (
            <li key={client.name} className={`tile-${client.tile}`}>
              <img src={client.logo} alt={client.name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section" id="projects">
      <div className="wrap section-head" data-reveal>
        <h2>Problems clients handed us</h2>
        <p className="lead">Five different problems, and what we built for each.</p>
      </div>
      <div className="wrap features">
        {FEATURES.map((f) => (
          <article className="feature" key={f.title}>
            <div className="feature-copy" data-reveal>
              <p className="feature-client"><b>{f.field}</b> {f.client}</p>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <p className="feature-detail">{f.detail}</p>
              {f.link && <a className="text-link" href={f.link.href}>{f.link.label}</a>}
            </div>
            {f.visual}
          </article>
        ))}
      </div>

      <div className="wrap ledger" data-reveal>
        <h3>More of our work</h3>
        <ul>
          {MORE_WORK.map((p) => (
            <li key={p.title}>
              <h4>
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener">{p.title}</a>
                ) : (
                  p.title
                )}
              </h4>
              <p className="ledger-kind">{p.kind}</p>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <StringRule />

    <section className="section" id="services">
      <div className="wrap section-head" data-reveal>
        <h2>What we can take off your hands</h2>
      </div>
      <div className="wrap services">
        {SERVICES.map((s) => (
          <article key={s.title} data-reveal>
            <h3>{s.title}</h3>
            <div>
              <p>{s.text}</p>
              <ul className="tags">
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            {s.href ? <a className="text-link" href={s.href}>{s.linkLabel}</a> : <span />}
          </article>
        ))}
      </div>
    </section>

    <StringRule />

    <Timeline />

    <section className="section" id="about">
      <div className="wrap about">
        <div data-reveal>
          <h2>Medhā is Sanskrit for intelligence</h2>
          <p className="lead">
            Our logo is an M strung like a veena. Tools come and go, AI included. What lasts is
            understanding a problem well, and building something people can depend on.
          </p>
          <dl className="numbers">
            <div><dt>Projects delivered</dt><dd>15+</dd></div>
            <div><dt>Founded</dt><dd>2022</dd></div>
            <div><dt>Countries</dt><dd>2</dd></div>
          </dl>
        </div>
        <div className="director" id="about-founder" data-reveal>
          <blockquote>“Empowered women build stronger businesses.”</blockquote>
          <p className="director-name">
            <b>Nalina H R</b>
            Managing Director
          </p>
          <p>
            Medhā Labs is a women-empowered company, built on the belief that inclusive leadership
            drives stronger businesses. Nalina brings discipline, clarity and purpose to every
            product we deliver.
          </p>
          <ul className="principles">
            {PRINCIPLES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </>
);

export default Home;
