import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/contact.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "" };

// Where the form actually submits to. Set VITE_FORM_ENDPOINT in a .env file
// to your own Formspree endpoint (https://formspree.io — free, no backend
// needed) or any other endpoint that accepts a POST of form data and
// returns 2xx on success. See README.md -> "Wiring up the contact form".
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!form.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!emailPattern.test(form.email)) {
    errors.email = "That email address doesn't look right.";
  }
  if (!form.message.trim()) errors.message = "Let me know what you're looking for.";
  return errors;
}

const Contact = () => {
  useDocumentTitle("Contact");

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");

    // Without a configured endpoint, fall back to a simulated send so the
    // spinner/success states still have something to show in a fresh
    // checkout of this project.
    if (!FORM_ENDPOINT) {
      setTimeout(() => {
        setStatus("sent");
        setForm(initialForm);
        setTouched({});
      }, 1200);
      return;
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      setStatus("sent");
      setForm(initialForm);
      setTouched({});
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Contact</li>
            </ol>
          </nav>
          <span className="eyebrow">Get In Touch</span>
          <h1 className="page-header__title">Let's talk about your dream home</h1>
          <p className="section-lede">
            Questions about a room, the budget plan, or want a similar layout built for your own
            plot? Send a message and I'll get back to you.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              {status === "sent" && (
                <div className="alert alert-success contact-alert" role="alert">
                  Thank you — your message has been sent. I'll reply within a couple of days.
                </div>
              )}
              {status === "error" && (
                <div className="alert alert-danger contact-alert contact-alert--error" role="alert">
                  Something went wrong sending that — please try again, or email{" "}
                  <a href="mailto:hello@mydreamhome.example">hello@mydreamhome.example</a> directly.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      type="text"
                      className={`form-control ${touched.name && errors.name ? "is-invalid" : ""}`}
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Your full name"
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby="name-error"
                    />
                    {touched.name && errors.name && (
                      <div id="name-error" className="contact-form__error">{errors.name}</div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className={`form-control ${touched.email && errors.email ? "is-invalid" : ""}`}
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="you@example.com"
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby="email-error"
                    />
                    {touched.email && errors.email && (
                      <div id="email-error" className="contact-form__error">{errors.email}</div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="phone" className="form-label">Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input
                      type="text"
                      className="form-control"
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      className={`form-control ${touched.message && errors.message ? "is-invalid" : ""}`}
                      id="message"
                      name="message"
                      rows="5"
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Tell me a little about what you're looking for"
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby="message-error"
                    />
                    {touched.message && errors.message && (
                      <div id="message-error" className="contact-form__error">{errors.message}</div>
                    )}
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn-brass contact-form__submit" disabled={status === "sending"}>
                      {status === "sending" && (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                      )}
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </button>
                    {!FORM_ENDPOINT && (
                      <p className="contact-form__note">
                        Demo mode: no form endpoint configured yet, so submissions aren't sent
                        anywhere. See README.md to wire this up.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-5">
              <div className="contact-info-card">
                <span className="eyebrow">Contact Information</span>
                <h2 className="contact-info-card__title">Reach out directly</h2>
                <ul className="list-unstyled contact-info-card__list">
                  <li>
                    <span className="contact-info-card__label">Email</span>
                    <a href="mailto:hello@mydreamhome.example">hello@mydreamhome.example</a>
                  </li>
                  <li>
                    <span className="contact-info-card__label">Phone</span>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </li>
                  <li>
                    <span className="contact-info-card__label">Address</span>
                    <span>Dream Villa Estate, Pune, Maharashtra, India</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
