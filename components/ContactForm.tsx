"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { CONTACT_LIMITS } from "@/lib/contact";
import { Icon } from "./Icon";

type Status =
  | { state: "idle" | "sending" | "sent" }
  | { state: "error"; text: string; mailto: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ state: "sending" });

    let text = "Your message could not be sent.";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      text = (await response.json()).error ?? text;
    } catch {
      // Offline or no readable answer: the default text applies.
    }
    // Keep what was typed, and offer it as a ready-made email.
    const query = `subject=${encodeURIComponent(values.title)}&body=${encodeURIComponent(values.message)}`;
    setStatus({ state: "error", text, mailto: `mailto:${site.email}?${query}` });
  }

  return (
    <form className="contact-form" onSubmit={send}>
      <label>
        Name
        <input name="name" autoComplete="name" maxLength={CONTACT_LIMITS.name} required />
      </label>
      <label>
        Your email
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email}
          required
        />
      </label>
      <label className="wide">
        Title
        <input name="title" maxLength={CONTACT_LIMITS.title} required />
      </label>
      <label className="wide">
        Message
        <textarea name="message" rows={4} maxLength={CONTACT_LIMITS.message} required />
      </label>
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button className="button button-orange" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending" : "Send email"}
        <Icon name="arrow-up-right-dark" />
      </button>
      <p className="form-status" role="status">
        {status.state === "sent" && "Sent. Thank you, I’ll reply by email."}
        {status.state === "error" && (
          <>
            {status.text} <a href={status.mailto}>Use your email app</a>
          </>
        )}
      </p>
    </form>
  );
}
