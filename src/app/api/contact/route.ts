import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact-validation";

/**
 * POST /api/contact
 *
 * Validates the enquiry and forwards it to CONTACT_FORM_ENDPOINT as JSON.
 * Works with Formspree, Web3Forms (set CONTACT_FORM_ACCESS_KEY), Getform,
 * or any webhook (Zapier / Make / your own mailer). See README.md.
 */
export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without forwarding them.
  if (body.company) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const enquiry = {
    name: body.name.trim(),
    contact: body.contact.trim(),
    email: body.contact.includes("@") ? body.contact.trim() : undefined,
    subject: `Website enquiry: ${body.subject.trim()}`,
    message: body.message.trim(),
    source: "kantamgraphics.com/contact",
    submittedAt: new Date().toISOString(),
  };

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] CONTACT_FORM_ENDPOINT not set — enquiry logged only:", enquiry);
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] CONTACT_FORM_ENDPOINT is not configured.");
    return NextResponse.json(
      { message: "Our form is temporarily unavailable. Please reach us on WhatsApp or by phone." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...enquiry,
        ...(process.env.CONTACT_FORM_ACCESS_KEY ? { access_key: process.env.CONTACT_FORM_ACCESS_KEY } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Upstream responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to forward enquiry:", err);
    return NextResponse.json(
      { message: "We couldn't send your message right now. Please try again or reach us on WhatsApp." },
      { status: 502 },
    );
  }
}
