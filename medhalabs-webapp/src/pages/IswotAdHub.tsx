import AdHubDemo from "../components/AdHubDemo";
import PageHead from "../components/PageHead";

const STEPS = [
  { title: "Connect", text: "Link the ad accounts you already have. Campaigns that are running can be imported." },
  { title: "Write", text: "Write the ad once and see how it will look on each platform." },
  { title: "Split", text: "Divide one budget between platforms. Switch one off and the rest share its money." },
  { title: "Approve", text: "Ads are published paused. They start spending only when someone approves them." },
  { title: "Ask", text: "Ask how the ads are doing in plain English. It reads the data and never changes it." },
];

const IswotAdHub = () => (
  <>
    <PageHead
      title="Your ad accounts in one workspace"
      lead="iSwot AdHub is the ad workspace we built for iSwot Tech. It brings Facebook, Instagram, WhatsApp, Google and YouTube ads together, and nothing spends until someone approves it."
      action="Talk about your ads"
    />

    <section className="wrap" aria-label="Clickable demo of iSwot AdHub">
      <AdHubDemo />
      <p className="demo-note">
        Click through it. The brands, campaigns and numbers are invented to show how the software works.
        They are not iSwot’s results.
      </p>
    </section>

    <section className="section">
      <div className="wrap section-head" data-reveal>
        <h2>From account to answer</h2>
      </div>
      <ol className="wrap steps" data-reveal>
        {STEPS.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="section">
      <div className="wrap split" data-reveal>
        <h2>Built on our own product</h2>
        <div className="prose">
          <p>
            iSwot AdHub runs on AdMedha, the ad platform we make and run ourselves. A client gets a
            workspace that already works, and we keep improving it for everyone who uses it.
          </p>
          <p>
            AdMedha is open for beta sign-ups at{" "}
            <a href="https://admedha.com" target="_blank" rel="noopener">admedha.com</a>. It is built with
            Next.js, FastAPI, PostgreSQL and Gemini.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default IswotAdHub;
