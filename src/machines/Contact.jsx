import { useState } from "react";
import { FORM_ENDPOINT, contacts } from "../data/contact";
import { sfx } from "../lib/sound";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(`Form service answered ${res.status}`);
      form.reset();
      sfx.coin();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="contact">
      <div>
        <h2>Let&rsquo;s work together</h2>
        <p>
          I&rsquo;m open to collaborating on impactful projects and to new opportunities.
          Send a message and I&rsquo;ll get back to you.
        </p>
        <ul className="ways">
          {contacts.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
                <span>{c.label}</span>{c.value}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" name="name" autoComplete="name" required />
        <label htmlFor="c-email">Your email</label>
        <input id="c-email" type="email" name="email" autoComplete="email" required />
        <label htmlFor="c-message">Your message</label>
        <textarea id="c-message" name="message" rows="4" required />
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <p role="status" className={status}>
          {status === "success" && "Thanks! Your message was sent."}
          {status === "error" && "That didn't send. Please try again, or email me directly."}
        </p>
      </form>
    </div>
  );
}
