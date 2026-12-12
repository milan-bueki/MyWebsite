import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { EMAIL, PROFILES } from "../profiles";
import "./Contact.css";

const FORMSPREE_FORM_ID = "xkgbjbko"; // public by design, it is part of the form's endpoint URL
const CONFIRMATION_MS = 4000;

export default function Contact() {
  // reset is the 3rd tuple element in @formspree/react v3 (state has no reset())
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);

  // Show the confirmation for a few seconds, then bring back an empty form.
  useEffect(() => {
    if (!state.succeeded) return;
    const timer = setTimeout(reset, CONFIRMATION_MS);
    return () => clearTimeout(timer);
  }, [state.succeeded, reset]);

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-index">03</span>Contact
          </p>
          <h2 id="contact-title" className="contact-title">
            Let’s get <span className="serif">in touch.</span>
          </h2>
          <p className="contact-text">
            Send me a message using the form or write to me directly.
          </p>

          <a href={`mailto:${EMAIL}`} className="contact-mail">
            {EMAIL}
          </a>

          <ul className="contact-profiles">
            {PROFILES.map((profile) => (
              <li key={profile.label}>
                <a href={profile.href} target="_blank" rel="noopener noreferrer">
                  <profile.Icon aria-hidden="true" />
                  <span>{profile.label}</span>
                  <span className="contact-handle">{profile.handle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-panel" data-reveal style={{ "--i": 1 }}>
          {state.succeeded ? (
            <p className="contact-success" role="status">
              <span className="contact-check" aria-hidden="true">✓</span>
              Message sent successfully. Thank you!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" name="name" autoComplete="name" required maxLength={200} />
                <ValidationError prefix="Name" field="name" errors={state.errors} className="field-error" />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" autoComplete="email" required maxLength={320} />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="field-error" />
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required maxLength={5000} />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="field-error" />
              </div>

              <ValidationError errors={state.errors} className="field-error" role="alert" />

              <button type="submit" disabled={state.submitting} className="btn contact-submit">
                {state.submitting ? "Sending…" : "Send message"}
                <span className="btn-arrow" aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
