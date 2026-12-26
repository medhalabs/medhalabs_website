import PageHead from "../components/PageHead";
import StringRule from "../components/StringRule";
import { MORE_WORK, PRODUCTS } from "../content";

const WebDevelopment = () => (
  <>
    <PageHead
      title="Web development in Bangalore, from first site to full platform"
      lead="We design and build business websites, product catalogues and custom web apps, then stay on to look after them."
    />

    <section className="section">
      <div className="wrap ledger" data-reveal>
        <h2>Sites we’ve built</h2>
        <ul>
          {MORE_WORK.map((p) => (
            <li key={p.title}>
              <h3>
                {p.link ? <a href={p.link} target="_blank" rel="noopener">{p.title}</a> : p.title}
              </h3>
              <p className="ledger-kind">{p.kind}</p>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <StringRule />

    <section className="section">
      <div className="wrap split" data-reveal>
        <h2>When a website isn’t enough</h2>
        <div className="prose">
          <p>
            Some problems need software: a portal, an internal tool, a product of your own. We build
            those with React and TypeScript, backed by solid APIs and cloud hosting on AWS or Azure, with
            automated releases and monitoring in place.
          </p>
          <p>
            For Venmox Fintech we built the whole trading platform: live market data, sign-in, billing and
            a staff panel. <a href="https://venmoxfintec.com/" target="_blank" rel="noopener">See it live</a>.
          </p>
          <p>
            We know what running software involves because we run our own. {PRODUCTS[0].name} handles GST
            billing and stock. {PRODUCTS[2].name} runs school admissions, attendance and fees.{" "}
            {PRODUCTS[1].name} brings customer support into one shared inbox.
          </p>
        </div>
      </div>
      <div className="wrap split" data-reveal>
        <h2>Being found</h2>
        <div className="prose">
          <p>
            A site nobody finds is a brochure in a drawer. We write the copy, structure the pages for
            search and can run the campaigns behind it, as we have for Technosys India and Nesara Organics.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default WebDevelopment;
