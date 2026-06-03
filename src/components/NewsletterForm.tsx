"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [message, setMessage] = useState("");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email") }),
    });
    const result = (await response.json()) as { message?: string; error?: string };
    setMessage(result.message ?? result.error ?? "Try again.");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <div>
      <form className="newsletter-form" onSubmit={subscribe}>
        <label className="sr-only" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Your email address"
          required
        />
        <button type="submit">Subscribe</button>
      </form>
      {message && <p className="form-message">{message}</p>}
    </div>
  );
}
