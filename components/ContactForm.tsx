"use client";

import { useState } from "react";
import { contact } from "@/data/profile";

// UI-only: there is no backend. Submitting opens the visitor's email app with the
// message prefilled, so nothing is silently lost. Swap in an API route or a form
// service (Formspree, etc.) when you want messages delivered directly.
export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(v.subject || `Portfolio inquiry from ${v.name}`);
    const body = encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} aria-label="Contact form">
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="c-name" className="form-label">Name</label>
          <input id="c-name" className="form-control" required autoComplete="name" value={v.name} onChange={set("name")} />
        </div>
        <div className="col-md-6">
          <label htmlFor="c-email" className="form-label">Email</label>
          <input id="c-email" type="email" className="form-control" required autoComplete="email" value={v.email} onChange={set("email")} />
        </div>
        <div className="col-12">
          <label htmlFor="c-subject" className="form-label">Subject</label>
          <input id="c-subject" className="form-control" value={v.subject} onChange={set("subject")} />
        </div>
        <div className="col-12">
          <label htmlFor="c-msg" className="form-label">Message</label>
          <textarea id="c-msg" rows={6} className="form-control" required value={v.message} onChange={set("message")} />
        </div>
        <div className="col-12 d-flex flex-wrap align-items-center gap-3">
          <button type="submit" className="btn btn-brand">Send via email app <i className="bi bi-send ms-1" aria-hidden="true" /></button>
          <span className="form-note">No backend: this opens your email app with the message prefilled.</span>
        </div>
      </div>
    </form>
  );
}
