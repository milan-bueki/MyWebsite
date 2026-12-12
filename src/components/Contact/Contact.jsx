import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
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
    <section className="contact-section" id="contact">
      <h2 className="contact-heading">Contact Form</h2>

      {state.succeeded ? (
        <p className="contact-success">
          Message sent successfully.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name" className="contact-label">
            Name:
            <input id="name" type="text" name="name" className="contact-input" required />
          </label>
          <ValidationError prefix="Name" field="name" errors={state.errors} />

          <label htmlFor="email" className="contact-label">
            Email:
            <input id="email" type="email" name="email" className="contact-input" required />
          </label>
          <ValidationError prefix="Email" field="email" errors={state.errors} />

          <label htmlFor="message" className="contact-label">
            Message:
            <textarea id="message" name="message" rows="5" className="contact-textarea" required />
          </label>
          <ValidationError prefix="Message" field="message" errors={state.errors} />

          <button type="submit" disabled={state.submitting} className="contact-button">
            Send
          </button>
        </form>
      )}
    </section>
  );
}
