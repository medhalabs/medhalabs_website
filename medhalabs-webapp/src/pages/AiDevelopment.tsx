import PageHead from "../components/PageHead";
import StringRule from "../components/StringRule";
import { ProofPicker } from "../components/SketchProof";
import { AnswerVisual, StreetVisual } from "../components/WorkVisuals";
import { PRINCIPLES } from "../content";

const AiDevelopment = () => (
  <>
    <PageHead
      title="AI development in Bengaluru, built around your own data"
      lead="We build AI that does one job well inside your business: watching a street, answering a question about last month, or reading a drawing."
      action="Describe the job"
    />

    <section className="section">
      <div className="wrap features">
        <article className="feature">
          <div className="feature-copy" data-reveal>
            <h2>AI that sees</h2>
            <p>
              SmartLED Command Center, built for Nivon Technologies in Bengaluru, counts real viewers of
              LED advertising vehicles. Its YOLO model was fine-tuned on 128 GB of Indian road footage. A live
              fleet map, campaign schedule and proof-of-performance reports sit around it.
            </p>
          </div>
          <StreetVisual />
        </article>
        <article className="feature">
          <div className="feature-copy" data-reveal>
            <h2>AI that answers</h2>
            <p>
              AWF Analytics gives an Australian manufacturer nine role-based dashboards and an assistant
              that takes questions in plain English. It is read-only, and it shows the query behind every
              answer so people can check it.
            </p>
            <a className="text-link" href="/awf-analytics/">See AWF Analytics</a>
          </div>
          <AnswerVisual />
        </article>
        <article className="feature">
          <div className="feature-copy" data-reveal>
            <h2>AI that reads</h2>
            <p>
              For Encore Sheet Metal in Australia we built a system that turns a photo of a handwritten
              profile into finished production data. We have since trained our first in-house model for
              the same kind of drawing.
            </p>
            <a className="text-link" href="/ai-for-sheet-metal/">See it read real sketches</a>
          </div>
          <ProofPicker />
        </article>
      </div>
    </section>

    <StringRule />

    <section className="section">
      <div className="wrap split" data-reveal>
        <h2>How we like to work</h2>
        <ul className="principles">
          {PRINCIPLES.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default AiDevelopment;
