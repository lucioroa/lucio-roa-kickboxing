"use client";

/* "use client" = este componente corre en el navegador.
   Lo necesita porque usa useState y escucha el submit del form. */

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { contact } from "@/data/content";

type Status = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          contact: String(data.get("contact") ?? ""),
          message: String(data.get("message") ?? ""),
        }),
      });

      if (!res.ok) throw new Error("fallo el envio");

      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id={contact.id}>
      <div className="wrap gutter">
        <Reveal>
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2>{contact.heading}</h2>
          <p>{contact.text}</p>
        </Reveal>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="f-name">{contact.fields.name.label}</label>
            <input id="f-name" name="name" type="text" required />
          </div>

          <div className="field">
            <label htmlFor="f-contact">{contact.fields.contact.label}</label>
            <input id="f-contact" name="contact" type="text" required />
          </div>

          <div className="field">
            <label htmlFor="f-msg">{contact.fields.message.label}</label>
            <textarea
              id="f-msg"
              name="message"
              placeholder={contact.fields.message.placeholder}
            />
          </div>

          <button
            className="btn-primary"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? contact.sending : contact.submit}
          </button>

          {status === "ok" && (
            <div className="confirm" role="status">
              {contact.success}
            </div>
          )}

          {status === "error" && (
            <div className="confirm" role="alert">
              {contact.error}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
