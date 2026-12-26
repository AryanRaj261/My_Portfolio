import { useState } from "react";
import { FiCheck, FiCopy, FiMail, FiSend } from "react-icons/fi";
import { copyToClipboard } from "../lib/clipboard";

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

export function ContactForm({ recipientEmail }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const [error, setError] = useState("");
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
    if (status !== "idle") setStatus("idle");
  };

  const buildSummary = () =>
    `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (contactEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        return;
      } catch {
        setStatus("error");
        setError("Could not send automatically right now — use the email draft button below.");
        return;
      }
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Aryan,\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  };

  const handleCopyDraft = async () => {
    if (!form.message.trim()) {
      setError("Write a message first before copying.");
      return;
    }
    await copyToClipboard(buildSummary());
    setCopiedDraft(true);
    window.setTimeout(() => setCopiedDraft(false), 2000);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Send a message to Aryan">
      <div className="contact-form__head">
        <span className="contact-form__label"><FiMail aria-hidden="true" /> Quick message</span>
        <small>{contactEndpoint ? "Direct delivery" : "Opens your mail app"}</small>
      </div>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </label>
        <label className="contact-form__field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
      </div>
      <label className="contact-form__field">
        <span>Message</span>
        <textarea
          name="message"
          rows={3}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about the role, project, or collaboration…"
          required
        />
      </label>

      {error && <p className="contact-form__status is-error" role="alert">{error}</p>}
      {status === "sent" && (
        <p className="contact-form__status is-success" role="status">
          <FiCheck aria-hidden="true" /> Message sent! Aryan will get back to you soon.
        </p>
      )}
      {status === "mailto" && (
        <p className="contact-form__status is-success" role="status">
          <FiCheck aria-hidden="true" /> Draft opened in your email app. You can also copy the message below.
        </p>
      )}

      <div className="contact-form__actions">
        <button type="submit" className="contact-form__submit" disabled={status === "sending"}>
          <FiSend aria-hidden="true" />
          <span>{status === "sending" ? "Sending…" : contactEndpoint ? "Send message" : "Compose email"}</span>
        </button>
        <button type="button" className="contact-form__copy" onClick={handleCopyDraft}>
          {copiedDraft ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          <span>{copiedDraft ? "Copied" : "Copy text"}</span>
        </button>
      </div>
    </form>
  );
}
