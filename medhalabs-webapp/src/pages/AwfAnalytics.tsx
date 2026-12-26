import { FigureProof } from "../components/FigureProof";
import PageHead from "../components/PageHead";
import StringRule from "../components/StringRule";
import { AnswerVisual } from "../components/WorkVisuals";
import { TESTED } from "../figures";

const AwfAnalytics = () => (
  <>
    <PageHead
      title="Click a figure, see the records behind it"
      lead="AWF Analytics is the reporting platform we built for AWF Sheetmetal in Seymour, Australia. When someone doubts a number, they click it. The software lists the records, works the number out again and says whether the two agree."
      action="Talk about your data"
    />

    <section className="wrap demo-wide" aria-label="Try it">
      <FigureProof />
    </section>

    <section className="section" id="results">
      <dl className="wrap results results-first">
        <div data-reveal>
          <dd>267 of 267</dd>
          <dt>checks agreed wherever there were records to work from</dt>
        </div>
        <div data-reveal>
          <dd>77 figures</dd>
          <dt>tested, from revenue and late orders to quote conversion</dt>
        </div>
        <div data-reveal>
          <dd>4 date ranges</dd>
          <dt>all history, a financial year, a quarter and a single month</dt>
        </div>
      </dl>
      <div className="wrap split" data-reveal>
        <h2>How we measured this</h2>
        <div className="prose method">
          <p>
            On 26 December 2026 we ran the software’s own check on a copy of Encore Sheet Metal’s order
            data. Encore’s dashboards run on the same software as AWF Analytics.
          </p>
          <p>
            Of the 77 figures, 67 depend on the dates chosen, so we checked each over four date ranges.
            The other 10 show the latest position, so we checked those once. That makes 278 checks. A
            check passes only if the number worked out from the records equals the number on the dashboard.
          </p>
          <p>
            Of the 278, 267 had records to work from and all of them agreed. In 10 there was nothing to
            count and both sides said zero. In one there was no data on either side.
          </p>
          <p>
            This shows that the dashboard agrees with the records it holds. It does not test whether those
            records were entered correctly in the first place, and filtering by branch was not covered. One
            figure, active customers by month, is worked out from monthly totals rather than single records.
          </p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap section-head" data-reveal>
        <h2>The 77 figures we tested</h2>
      </div>
      <div className="wrap tested">
        {TESTED.map((group) => (
          <details key={group.area}>
            <summary>
              {group.area} <span>{group.figures.length}</span>
            </summary>
            <ul>
              {group.figures.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>

    <StringRule />

    <section className="section">
      <div className="wrap features">
        <article className="feature">
          <div className="feature-copy" data-reveal>
            <h2>Or just ask</h2>
            <p>
              Nine role-based dashboards refresh daily from the company’s own CRM. Beside them, a read-only
              AI assistant takes questions in plain English and shows the query behind every answer.
            </p>
            <p className="feature-detail">
              Built with FastAPI, Airflow, PostgreSQL, MongoDB, the Claude API and React.
            </p>
          </div>
          <AnswerVisual />
        </article>
      </div>
    </section>

    <section className="section">
      <div className="wrap split" data-reveal>
        <h2>Not only for manufacturers</h2>
        <div className="prose">
          <p>
            The dashboards read a business’s own database, so the idea carries over to any field that
            keeps records. Tell us which numbers people argue about, and where the records live.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default AwfAnalytics;
