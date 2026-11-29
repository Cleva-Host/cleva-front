"use client";

import { useState, type FormEvent } from "react";
import { FormMessage, type Message } from "@/components/forms/FormMessage";
import { sendContactMessage } from "@/lib/api";

const field = (data: FormData, name: string): string => String(data.get(name) ?? "").trim();

export function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: field(data, "name"),
      email: field(data, "email"),
      phone: field(data, "phone"),
      message: field(data, "message"),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setMessage({ type: "error", text: "Please fill in your name, email and message." });
      return;
    }

    setIsSending(true);
    setMessage(null);
    try {
      await sendContactMessage(payload);
      setMessage({ type: "success", text: "Thanks! Your message has been sent — we'll be in touch shortly." });
      form.reset();
    } catch (error: unknown) {
      const text =
        error instanceof Error && error.message ? error.message : "Something went wrong. Please try again later.";
      setMessage({ type: "error", text });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <form className="form__content" method="post" action="#" id="cleva-contact-form" onSubmit={handleSubmit}>
        <div className="form__control">
          <input type="text" className="input-form" name="name" id="name" placeholder="what is your name?" required />{" "}
          <input type="email" className="input-form" name="email" id="email" placeholder="Email Address" required />
        </div>
        <div className="form__control">
          <input type="text" className="input-form" name="phone" id="phone" placeholder="Phone Number" required />{" "}
          <select name="select" id="select" className="input-form">
            <option value="1">Select a state</option>
            <option value="Bangladesh">Bangladesh</option>
            <option value="India">India</option>
            <option value="Pakistan">Pakistan</option>
            <option value="Nepal">Nepal</option>
            <option value="Maldives">Maldives</option>
          </select>
        </div>
        <textarea
          name="message"
          id="message"
          cols={30}
          rows={10}
          placeholder="A brief description about your consultation"
          required
        />{" "}
        <input type="checkbox" name="checkbox" id="checkbox" />{" "}
        <label htmlFor="checkbox">
          By submitting your information you provide written consent to cleva and its family of brands contacting you.
        </label>{" "}
        <button type="submit" className="submit__btn" disabled={isSending}>
          {isSending ? "Sending…" : "Submit Now"}
        </button>
      </form>
      <FormMessage id="form-messages" message={message} />
    </>
  );
}
