import { NextResponse } from "next/server";
import { services } from "@/data/services";

/**
 * POST /api/enquiry — lead capture for audit/consultation forms.
 *
 * Spam controls: honeypot field, basic per-IP rate limit (in-memory; resets
 * per server instance — fine as a first line, use a shared store at scale),
 * and Cloudflare Turnstile verification when TURNSTILE_SECRET_KEY is set.
 *
 * Email: sent via Resend when RESEND_API_KEY and ENQUIRY_TO_EMAIL are set.
 * If email is not configured the route returns 503 not_configured — it never
 * pretends an enquiry was delivered.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  variant?: unknown; name?: unknown; phone?: unknown; email?: unknown;
  website?: unknown; service?: unknown; message?: unknown;
  consent?: unknown; companyWebsite?: unknown; turnstileToken?: unknown;
};

const str = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

// Basic rate limit: 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // crude memory guard
  return recent.length > MAX_PER_WINDOW;
}

function validate(body: Payload) {
  const variant = body.variant === "audit" ? "audit" : body.variant === "consultation" ? "consultation" : "";
  const values = {
    variant,
    name: str(body.name, 120),
    phone: str(body.phone, 32),
    email: str(body.email, 254),
    website: str(body.website, 300),
    service: str(body.service, 80),
    message: str(body.message, 1000),
    consent: body.consent === true,
  };
  const errors: Record<string, string> = {};
  if (!variant) errors.variant = "Unknown form type.";
  if (values.name.length < 2) errors.name = "Please enter your name.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.phone = "Enter a valid phone or WhatsApp number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (variant === "audit" || values.website) {
    try {
      const url = new URL(values.website.includes("://") ? values.website : `https://${values.website}`);
      if (!url.hostname.includes(".")) throw new Error("bad host");
      values.website = url.toString();
    } catch {
      errors.website = variant === "audit" ? "Enter a valid website, for example yourcompany.com." : "Enter a valid website or leave it blank.";
    }
  }
  const knownService = values.service === "not-sure" || services.some((s) => s.slug === values.service);
  if (!knownService) errors.service = "Please choose a service.";
  if (!values.consent) errors.consent = "Please confirm we may contact you about this enquiry.";
  return { values, errors };
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured — honeypot + rate limit still apply
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, code: "invalid_json", message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept so bots learn nothing; nothing is sent.
  if (str(body.companyWebsite, 200)) {
    return NextResponse.json({ ok: true, code: "accepted" });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, code: "rate_limited", message: "Too many enquiries from this connection. Please wait a few minutes or call/WhatsApp us." },
      { status: 429 },
    );
  }

  const { values, errors } = validate(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, code: "validation", message: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  const turnstileOk = await verifyTurnstile(str(body.turnstileToken, 4096), ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, code: "spam_check_failed", message: "Spam check failed. Please complete the verification and try again." },
      { status: 403 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    // Honest failure — never fake a delivered enquiry.
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Online enquiry email is not configured yet, so your message has not been sent. Please call or WhatsApp +91 7706834108.",
      },
      { status: 503 },
    );
  }

  const serviceTitle =
    values.service === "not-sure" ? "Not sure yet" : services.find((s) => s.slug === values.service)?.title ?? values.service;
  const kind = values.variant === "audit" ? "Free SEO & AI Visibility Audit" : "Free consultation";
  const lines: [string, string][] = [
    ["Enquiry type", kind],
    ["Name", values.name],
    ["Phone / WhatsApp", values.phone],
    ["Email", values.email],
    ["Website", values.website || "—"],
    ["Service", serviceTitle],
    ["Message", values.message || "—"],
  ];
  const from = process.env.ENQUIRY_FROM_EMAIL || "NasrGrow Website <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `[NasrGrow] ${kind} — ${values.name} (${serviceTitle})`,
        text: lines.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<h2>${escapeHtml(kind)}</h2><table>${lines
          .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
          .join("")}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch {
    return NextResponse.json(
      { ok: false, code: "send_failed", message: "We could not send your enquiry just now. Please call or WhatsApp +91 7706834108." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, code: "sent", message: "Enquiry sent." });
}
