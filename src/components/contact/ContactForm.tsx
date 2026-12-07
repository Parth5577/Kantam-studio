"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { validateContact, type ContactErrors, type ContactPayload } from "@/lib/contact-validation";
import { whatsappLink } from "@/config/site";
import { ArrowRight, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY: ContactPayload = { name: "", contact: "", subject: "", message: "", company: "" };
const MAX_MESSAGE = 2000;

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name as keyof ContactPayload]) setErrors(validateContact(next));
  };

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, contact: true, subject: true, message: true });
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: ContactErrors };
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || "Something went wrong.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setServerMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const waMessage = `Hi Kantam Studio! I'm ${values.name || "interested in working with you"}.${
    values.subject ? `\nSubject: ${values.subject}` : ""
  }${values.message ? `\n\n${values.message}` : ""}`;

  if (status === "success") {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <span className={styles.successIcon}>
          <CheckIcon />
        </span>
        <h3>Thank you, {values.name.split(" ")[0]}!</h3>
        <p>Your message has reached Kantam Studio. We&apos;ll get back to you shortly.</p>
        <p className={styles.successAlt}>Need a faster reply? Ping us on WhatsApp.</p>
        <div className={styles.successActions}>
          <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
            <WhatsAppIcon /> Continue on WhatsApp
          </a>
          <button type="button" className="btn btn--outline" onClick={reset}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const field = (name: keyof ContactPayload) => ({
    id: `cf-${name}`,
    name,
    value: values[name] ?? "",
    onChange,
    onBlur,
    "aria-invalid": Boolean(touched[name] && errors[name]),
    "aria-describedby": touched[name] && errors[name] ? `cf-${name}-error` : undefined,
  });

  const fieldError = (name: keyof ContactPayload) =>
    touched[name] && errors[name] ? (
      <p id={`cf-${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="cf-name">
            Name <span aria-hidden>*</span>
          </label>
          <input {...field("name")} type="text" autoComplete="name" placeholder="Your full name" required />
          {fieldError("name")}
        </div>
        <div className={styles.field}>
          <label htmlFor="cf-contact">
            Email or Phone <span aria-hidden>*</span>
          </label>
          <input
            {...field("contact")}
            type="text"
            autoComplete="email"
            placeholder="you@company.com / +91 …"
            required
          />
          {fieldError("contact")}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-subject">
          Subject <span aria-hidden>*</span>
        </label>
        <input {...field("subject")} type="text" placeholder="e.g. New logo & brand identity" required />
        {fieldError("subject")}
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-message">
          Message <span aria-hidden>*</span>
        </label>
        <textarea
          {...field("message")}
          rows={6}
          maxLength={MAX_MESSAGE}
          placeholder="Tell us about your brand, project and timeline…"
          required
        />
        <div className={styles.meta}>
          {fieldError("message")}
          <span className={styles.count}>
            {values.message.length}/{MAX_MESSAGE}
          </span>
        </div>
      </div>

      {/* Honeypot — hidden from people, catches basic spam bots */}
      <div className={styles.hp} aria-hidden>
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
      </div>

      {status === "error" && (
        <div className={styles.alert} role="alert">
          <p>{serverMessage}</p>
          <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer">
            Send it on WhatsApp instead →
          </a>
        </div>
      )}

      <button type="submit" className="btn btn--dark btn--block" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <span className={styles.spinner} aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send Message <ArrowRight />
          </>
        )}
      </button>
      <p className={styles.note}>* Required fields. We usually reply within one working day.</p>
    </form>
  );
}
