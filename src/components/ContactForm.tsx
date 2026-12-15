"use client";

import { useId, useState } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Posts to a Formspree-compatible endpoint (SITE.contactFormEndpoint). Errors show under their field
 * on submit; the sent line appears only after the endpoint answered OK.
 */
export function ContactForm({ endpoint }: { endpoint: string }) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") ?? "") !== "") return; // honeypot
    const next: Errors = {};
    if (String(data.get("name") ?? "").trim().length < 2) next.name = "Write your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim())) next.email = "Write an email address with an @, like name@example.com.";
    if (String(data.get("message") ?? "").trim().length < 10) next.message = "Write a message of at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.querySelector(`[name="${Object.keys(next)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      data.set("_subject", "Steadyfee: message from the contact form");
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field = (name: keyof Errors, label: string, el: React.ReactNode) => (
    <div className="field">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      {el}
      {errors[name] && (
        <p id={`${id}-${name}-err`} className="error">
          {errors[name]}
        </p>
      )}
    </div>
  );
  const a = (name: keyof Errors) => ({ id: `${id}-${name}`, name, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="card grid gap-5 p-6 sm:p-8">
      {field("name", "Name", <input {...a("name")} className="input" maxLength={100} autoComplete="name" />)}
      {field("email", "Email", <input {...a("email")} className="input" type="email" maxLength={200} autoComplete="email" />)}
      {field("message", "Message", <textarea {...a("message")} className="input" maxLength={5000} rows={6} />)}
      <div className="hidden" aria-hidden>
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">
        Send the message
      </button>
      <p role="status" className="text-[15px]">
        {status === "sending" && "Sending…"}
        {status === "sent" && "Your message is sent. We usually reply within a few working days."}
        {status === "error" && <span className="text-danger">The message could not be sent. Everything you typed is still here; please try again in a moment.</span>}
      </p>
    </form>
  );
}
