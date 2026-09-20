import { useState } from "react";
import Section from "./Section";

const FORM_ENDPOINT = "https://formspree.io/f/xwlpvbyo";

const contacts = [
  { label: "Email", value: "shakyapranay7@gmail.com", href: "mailto:shakyapranay7@gmail.com" },
  { label: "LinkedIn", value: "pranay-shakya", href: "https://www.linkedin.com/in/pranay-shakya-bb9953373/" },
  { label: "GitHub", value: "Pranay0702", href: "https://github.com/Pranay0702" },
];

const inputClass =
  "w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" label="Contact" title="Let's work together">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            I'm open to collaborating on impactful projects and to new
            opportunities. Send a message and I'll get back to you.
          </p>

          <ul className="mt-8 space-y-4">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-brand-100 px-5 py-4 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                    {c.label}
                  </span>
                  <span className="text-sm font-medium">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-brand-100 bg-white p-7 shadow-xl shadow-brand-100/40"
        >
          <input className={inputClass} type="text" name="name" placeholder="Your name" required />
          <input className={inputClass} type="email" name="email" placeholder="Your email" required />
          <textarea className={inputClass} name="message" rows="5" placeholder="Your message" required />

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-brand-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <p className="text-center text-sm font-medium text-brand-600">
              Thanks! Your message was sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm font-medium text-red-600">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}