/** Validation shared by the contact form (client) and the API route (server). */

export type ContactPayload = {
  name: string;
  contact: string; // email or phone
  subject: string;
  message: string;
  company?: string; // honeypot — must stay empty
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

export function validateContact(data: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = data.name?.trim() ?? "";
  const contact = data.contact?.trim() ?? "";
  const subject = data.subject?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Name is too long.";

  if (!contact) errors.contact = "Please enter your email or phone number.";
  else if (!EMAIL_RE.test(contact) && !(PHONE_RE.test(contact) && contact.replace(/\D/g, "").length >= 7))
    errors.contact = "Enter a valid email address or phone number.";

  if (subject.length < 3) errors.subject = "Please add a short subject.";
  else if (subject.length > 120) errors.subject = "Subject is too long.";

  if (message.length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  else if (message.length > 2000) errors.message = "Message is too long (max 2000 characters).";

  return errors;
}
