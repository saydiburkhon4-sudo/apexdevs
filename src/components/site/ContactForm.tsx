"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "./analytics-client";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const sentViewRef = useRef(false);
  const sectionRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          if (!sentViewRef.current) {
            sentViewRef.current = true;
            trackEvent("form_view");
          }
          obs.unobserve(e.target);
        }
      }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({ error: "Something went wrong" }));
        throw new Error(j.error ?? "Something went wrong");
      }
      trackEvent("form_submit", { service: payload.service || undefined });
      setStatus("ok");
      e.currentTarget.reset();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
      setStatus("error");
    }
  }

  return (
    <>
      <form ref={sectionRef} className="contact-form reveal" onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label>Your name</label>
            <input name="name" type="text" placeholder="Jane Smith" required />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input name="email" type="email" placeholder="jane@company.com" required />
          </div>
        </div>
        <div className="form-field">
          <label>Service needed</label>
          <select name="service" defaultValue="">
            <option value="" disabled>
              Select a service...
            </option>
            <option>Web Development</option>
            <option>Mobile App</option>
            <option>UI / UX Design</option>
            <option>Full-stack product</option>
          </select>
        </div>
        <div className="form-field">
          <label>Tell us about your project</label>
          <textarea
            name="message"
            placeholder="What are you building? Timeline, budget, any details that matter..."
          />
        </div>
        <button type="submit" className="form-submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message →"}
        </button>
      </form>
      {status === "ok" && (
        <p className="form-success">✓ Message sent! We&apos;ll be in touch within 24 hours.</p>
      )}
      {status === "error" && error && <p className="form-error">{error}</p>}
    </>
  );
}
