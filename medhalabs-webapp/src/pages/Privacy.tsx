import { EMAIL } from "../content";

const Privacy = () => (
  <section className="page-head">
    <div className="wrap prose legal">
      <h1>Privacy</h1>
      <p>Last updated 26 December 2026</p>
      <p>
        This page explains what Medhā Labs, a studio in Bengaluru, India, collects through
        medhalabs.in and what happens to it.
      </p>
      <h2>What we collect</h2>
      <p>
        Only what you type into the contact form: your name, email address, message, what you need
        help with and, if you choose to add them, your company and phone number. If you email us, we
        receive whatever your email contains.
      </p>
      <h2>Why we collect it</h2>
      <p>To reply to you and, if we work together, to run the project. We don’t sell your details.</p>
      <h2>Who handles it</h2>
      <p>
        FormSubmit delivers the contact form to our email inbox, which is hosted by Google. This
        website is hosted by Vercel and loads its fonts from Google Fonts. Those services receive
        technical details such as your IP address when your browser connects to them.
      </p>
      <h2>Cookies and tracking</h2>
      <p>We don’t set cookies or run analytics on this website.</p>
      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete the details you sent us. Write to{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </div>
  </section>
);

export default Privacy;
