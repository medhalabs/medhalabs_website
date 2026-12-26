import FoldCanvas from "../fold/FoldCanvas";
import PageHead from "../components/PageHead";
import { ProofGallery } from "../components/SketchProof";
import StringRule from "../components/StringRule";

const STEPS = [
  ["Photograph the sketch", "A handwritten roofing or flashing profile, straight from the site or the counter."],
  ["Read the shape", "The AI works out the profile: where it runs, where it bends and which way it folds."],
  ["Match your catalogue", "It compares the shape with your own master catalogue, so a known profile gets its known name."],
  ["Take off the measurements", "Lengths are read from the handwriting and tied to the right part of the profile."],
  ["Fill in production data", "The result lands in the template your production system already expects."],
];

const QUESTIONS = [
  [
    "Which drawings can it read?",
    "Hand-drawn roofing and flashing profiles and similar sheet metal sketches. It picks up the lengths, the bends and folds, and the coloured side where the sketch marks one.",
  ],
  [
    "What happens when it gets one wrong?",
    "It holds back sketches it can’t draw safely and says why. In our test it still got six of 36 not fully right and flagged only three of those, so a person should check drawings before anything is cut.",
  ],
  [
    "Does it work with our own profiles?",
    "Yes. The system we built for Encore matches each sketch against Encore’s own master catalogue. Yours would start from your catalogue and your naming.",
  ],
  [
    "What comes out at the end?",
    "Structured data rather than another picture. For Encore, that is a completed production template in JSON. The format depends on what your system takes in.",
  ],
  [
    "Can we ask questions of our job data as well?",
    "Yes, that is a second system. For AWF Sheetmetal we built nine role-based dashboards and a read-only assistant that answers in plain English and shows the query it used.",
  ],
  [
    "What do you need from us to begin?",
    "A handful of real sketches, your profile catalogue if you have one, and an example of the data your production system expects.",
  ],
];

const SheetMetal = () => (
  <>
    <PageHead
      title="AI that reads hand-drawn sheet metal sketches"
      lead="Flashings still arrive as a sketch and a few numbers. We build AI that reads the lengths, bends and folds, so nobody has to type them in again."
      action="Talk about your drawings"
    >
      <FoldCanvas />
    </PageHead>

    <section className="section" id="results">
      <div className="wrap section-head" data-reveal>
        <h2>Real sketches, straight through</h2>
        <p className="lead">
          These hand sketches came from Encore. The software made the drawing beside each one, and
          nobody corrected it. Lengths are in millimetres, and C marks the coloured side.
        </p>
      </div>
      <ProofGallery />
      <dl className="wrap results">
        <div data-reveal>
          <dd>124 of 124</dd>
          <dt>measurements read correctly in the 34 sketches it drew</dt>
        </div>
        <div data-reveal>
          <dd>30 of 36</dd>
          <dt>suitable sketches drawn fully right with no correction, every length and every bend</dt>
        </div>
        <div data-reveal>
          <dd>4 of 4</dd>
          <dt>sketches unsuitable for automatic drawing held back for a person</dt>
        </div>
      </dl>
      <div className="wrap split" data-reveal>
        <h2>How we measured this</h2>
        <div className="prose method">
          <p>
            On 6 December 2026 we tested 40 hand sketches supplied by Encore. A person read the correct
            answer for each one by eye. Four were judged unsuitable for automatic drawing, which leaves
            36. One tapered profile was left out, because tapers go through a separate process.
          </p>
          <p>
            A sketch counts as right only if every length matches, every bend turns the correct way, and
            each angle is within the tolerance set for that sketch, usually 15°.
          </p>
          <p>
            Six of the 36 were not fully right. Four had a wrong bend with every length correct, and two
            were not drawn. The software flagged three of those six for checking.
          </p>
          <p>
            These sketches were also used while improving the software, so results on new sketches may
            differ. Short folds are drawn larger than scale so they can be seen.
          </p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap section-head" data-reveal>
        <h2>From a photo to production data</h2>
        <p className="lead">This is the workflow we built for Encore Sheet Metal, and took to production.</p>
      </div>
      <ol className="wrap steps">
        {STEPS.map(([title, text]) => (
          <li key={title} data-reveal>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>

    <StringRule />

    <section className="section">
      <div className="wrap split" data-reveal>
        <h2>Now with our own AI model</h2>
        <div className="prose">
          <p>
            We trained our first in-house AI for Encore Sheet Metal, Australia. Fine-tuned from
            Microsoft's open Florence-2 vision-language model, it reads hand-drawn sheet metal
            sketches (lengths, bends, folds and all) and runs on our own hardware.
          </p>
        </div>
      </div>
      <div className="wrap split" data-reveal>
        <h2>Two Australian fabricators</h2>
        <div className="prose">
          <p>
            <b>Encore Sheet Metal</b> came to us for an AI Drawing Matcher for its fabrication
            workflow. It was our first international project.
          </p>
          <p>
            <b>AWF Sheetmetal</b> in Seymour uses AWF Analytics, a business-intelligence platform
            that refreshes daily from its own CRM data.{" "}
            <a href="/awf-analytics/">See how it checks its own numbers</a>.
          </p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap split">
        <h2 data-reveal>Common questions</h2>
        <div className="questions" data-reveal>
          {QUESTIONS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default SheetMetal;
