"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  email: string;
  organization: string;
  service: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  organization: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to send message right now.");
      }

      setStatus("success");
      setFeedback(data.message || "Your message has been sent.");
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-card">
      <div className="form-grid">
        <div className="field-group">
          <label htmlFor="name" className="field-label">
            Full name
          </label>
          <input
            id="name"
            className="input-field"
            type="text"
            placeholder="Chidi Okafor"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            className="input-field"
            type="email"
            placeholder="you@organisation.com"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </div>
      </div>

      <div className="field-group single-gap">
        <label htmlFor="organization" className="field-label">
          Organisation
        </label>
        <input
          id="organization"
          className="input-field"
          type="text"
          placeholder="Your organisation"
          value={form.organization}
          onChange={(event) => setForm({ ...form, organization: event.target.value })}
        />
      </div>

      <div className="field-group single-gap">
        <label htmlFor="service" className="field-label">
          Service needed
        </label>
        <select
          id="service"
          className="select-field"
          value={form.service}
          onChange={(event) => setForm({ ...form, service: event.target.value })}
          required
        >
          <option value="">Select a service</option>
          <option value="Simulation Platform">Simulation Platform</option>
          <option value="Web Application">Web Application</option>
          <option value="E-Learning Solution">E-Learning Solution</option>
          <option value="Data Dashboard">Data Dashboard</option>
          <option value="AI-Supported Tool">AI-Supported Tool</option>
          <option value="Brand & Digital Identity">Brand & Digital Identity</option>
        </select>
      </div>

      <div className="field-group single-gap">
        <label htmlFor="message" className="field-label">
          Project brief
        </label>
        <textarea
          id="message"
          className="textarea-field"
          placeholder="Tell us about your project goals, users, and timeline..."
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="button primary form-button" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {feedback ? (
          <p className={`form-feedback ${status === "success" ? "success" : "error"}`}>
            {feedback}
          </p>
        ) : (
          <p className="form-note">We usually respond within 24 hours.</p>
        )}
      </div>
    </form>
  );
}
