import { useState, type FormEvent } from "react";
import { EMAIL } from "../content";

type Status = "idle" | "sending" | "success" | "error";

const NEEDS = [
  "A new product or app",
  "Automation or AI",
  "Dashboards and data",
  "Business website",
  "Brand and marketing",
  "Not sure yet",
];

const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div data-reveal>
          <h2>Bring us the problem</h2>
          <p className="lead">
            Tell us what’s slow, broken or missing, whatever field you’re in. We’ll reply by email
            with questions or a way forward.
          </p>
          <p>
            Prefer to write directly? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
        <form className="contact-form" onSubmit={submit} data-reveal>
          <input type="hidden" name="_subject" value="New enquiry from Medhā Labs website" />
          <input type="hidden" name="_captcha" value="false" />
          <input className="trap" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="field">
            <label htmlFor="c-name">Name</label>
            <input id="c-name" name="name" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="c-company">Company <span>optional</span></label>
            <input id="c-company" name="company" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="c-phone">Phone or WhatsApp <span>optional</span></label>
            <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
          </div>
          <div className="field field-wide">
            <label htmlFor="c-need">What do you need?</label>
            <select id="c-need" name="need" required defaultValue="">
              <option value="" disabled>Choose one</option>
              {NEEDS.map((need) => (
                <option key={need}>{need}</option>
              ))}
            </select>
          </div>
          <div className="field field-wide">
            <label htmlFor="c-message">What would you like to fix or build?</label>
            <textarea id="c-message" name="message" required rows={4} />
          </div>
          <div className="field-wide contact-send">
            <button type="submit" className="button" disabled={status === "sending"}>
              {status === "sending" ? "Sending" : "Send enquiry"}
            </button>
            <p className="form-status" role="status">
              {status === "success" && "Your enquiry was sent. We’ll reply by email."}
              {status === "error" && (
                <>
                  That didn’t send. Please email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> instead.
                </>
              )}
              {(status === "idle" || status === "sending") && (
                <>
                  We use your details only to reply. <a href="/privacy/">Privacy</a>
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
