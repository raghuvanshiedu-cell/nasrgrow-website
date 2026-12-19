"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { site } from "@/data/site";

type Variant = "audit" | "consultation";
type Values = {
  name: string;
  phone: string;
  email: string;
  website: string;
  service: string;
  message: string;
  consent: boolean;
  companyWebsite: string; // honeypot
};
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "submitting" | "success" | "error";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: { sitekey: string; callback: (token: string) => void; "expired-callback"?: () => void }) => string;
      reset: (id?: string) => void;
    };
  }
}
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const initialValues: Values = {
  name: "",
  phone: "",
  email: "",
  website: "",
  service: "",
  message: "",
  consent: false,
  companyWebsite: "",
};

function validate(values: Values, variant: Variant): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone or WhatsApp number with country code if outside India.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (variant === "audit") {
    const raw = values.website.trim();
    if (!raw) {
      errors.website = "Enter the website you want us to audit.";
    } else {
      try {
        const url = new URL(raw.includes("://") ? raw : `https://${raw}`);
        if (!url.hostname.includes(".")) throw new Error("Invalid host");
      } catch {
        errors.website = "Enter a valid website, for example yourcompany.com.";
      }
    }
  }
  if (!values.service) errors.service = "Please choose a service.";
  if (values.message.trim().length > 1000) errors.message = "Please keep this under 1,000 characters.";
  if (!values.consent) errors.consent = "Please confirm we may contact you about this enquiry.";
  return errors;
}

export function LeadForm({ variant, defaultService = "" }: { variant: Variant; defaultService?: string }) {
  const uid = useId().replace(/:/g, "");
  const [values, setValues] = useState<Values>({ ...initialValues, service: defaultService });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileWidget = useRef<string | undefined>(undefined);

  // Cloudflare Turnstile widget — only rendered when a site key is configured.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;
    const render = () => {
      if (window.turnstile && turnstileRef.current && !turnstileWidget.current) {
        turnstileWidget.current = window.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: setTurnstileToken,
          "expired-callback": () => setTurnstileToken(""),
        });
      }
    };
    if (window.turnstile) { render(); return; }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = render;
    document.head.appendChild(script);
  }, []);
  const isAudit = variant === "audit";

  const update = (field: keyof Values, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "idle") setStatus("idle");
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Honeypot: real visitors never see or fill this field.
    if (values.companyWebsite) {
      setStatus("success");
      return;
    }
    const nextErrors = validate(values, variant);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerMessage("Please complete the spam-check verification below, then submit again.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variant, ...values, turnstileToken }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean; code?: string; message?: string; errors?: Errors;
      };
      if (res.ok && data.ok) {
        setStatus("success");
        setServerMessage(
          isAudit
            ? "Your audit request has been emailed to NasrGrow. A person will review your site — no invented score. For anything urgent, call or WhatsApp us."
            : "Your consultation request has been emailed to NasrGrow. For anything urgent, call or WhatsApp us.",
        );
        setValues({ ...initialValues, service: defaultService });
      } else {
        if (data.errors) setErrors(data.errors);
        setServerMessage(
          data.message ||
            "We could not send your enquiry just now. Please call or WhatsApp us instead.",
        );
        setStatus("error");
      }
    } catch {
      setServerMessage("Network error — your enquiry was not sent. Please call or WhatsApp us instead.");
      setStatus("error");
    } finally {
      setTurnstileToken("");
      if (window.turnstile && turnstileWidget.current) window.turnstile.reset(turnstileWidget.current);
    }
  }

  const inputClass = (field: keyof Values) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal outline-none transition placeholder:text-charcoal/40 focus:ring-2 ${
      errors[field]
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
        : "border-charcoal/15 focus:border-emerald focus:ring-emerald/25"
    }`;

  const fieldError = (field: keyof Values) =>
    errors[field] ? (
      <span id={`${uid}-${field}-error`} className="mt-1 block text-xs font-medium text-red-700">
        {errors[field]}
      </span>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label={isAudit ? "Free SEO and AI Visibility Audit request" : "Free consultation request"}
      className="rounded-card bg-white p-5 text-charcoal shadow-lift sm:p-7"
    >
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald">
          {isAudit ? "Free audit" : "Free consultation"}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-forest">
          {isAudit ? "Free SEO & AI Visibility Audit" : "Talk to NasrGrow"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-charcoal/70">
          {isAudit
            ? "Tell us where to look. A person reviews your site—we never show an invented audit score."
            : "Tell us what you are trying to grow and we will suggest the most useful next step."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name <span className="text-red-600">*</span>
          <input
            className={inputClass("name")}
            name="name"
            autoComplete="name"
            placeholder="Full name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          />
          {fieldError("name")}
        </label>

        <label className="block text-sm font-medium">
          Phone / WhatsApp <span className="text-red-600">*</span>
          <input
            className={inputClass("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 …"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
          />
          {fieldError("phone")}
        </label>

        <label className="block text-sm font-medium">
          Email <span className="text-red-600">*</span>
          <input
            className={inputClass("email")}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
          />
          {fieldError("email")}
        </label>

        {isAudit ? (
          <label className="block text-sm font-medium">
            Website <span className="text-red-600">*</span>
            <input
              className={inputClass("website")}
              name="website"
              type="text"
              autoComplete="url"
              inputMode="url"
              placeholder="yourcompany.com"
              value={values.website}
              onChange={(e) => update("website", e.target.value)}
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? `${uid}-website-error` : undefined}
            />
            {fieldError("website")}
          </label>
        ) : (
          <label className="block text-sm font-medium">
            Website <span className="font-normal text-charcoal/50">(optional)</span>
            <input
              className={inputClass("website")}
              name="website"
              type="text"
              autoComplete="url"
              inputMode="url"
              placeholder="yourcompany.com"
              value={values.website}
              onChange={(e) => update("website", e.target.value)}
            />
          </label>
        )}

        <label className="block text-sm font-medium sm:col-span-2">
          Service you are interested in <span className="text-red-600">*</span>
          <select
            className={inputClass("service")}
            name="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${uid}-service-error` : undefined}
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
          {fieldError("service")}
        </label>

        <label className="block text-sm font-medium sm:col-span-2">
          {isAudit ? "What do you want to grow?" : "How can we help?"}
          <textarea
            className={inputClass("message")}
            name="message"
            rows={4}
            maxLength={1100}
            placeholder={isAudit ? "Your goal, market or biggest visibility problem…" : "Your goal, timeline or current challenge…"}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          />
          {fieldError("message")}
        </label>
      </div>

      {/* Honeypot spam trap */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input
            name="companyWebsite"
            tabIndex={-1}
            autoComplete="off"
            value={values.companyWebsite}
            onChange={(e) => update("companyWebsite", e.target.value)}
          />
        </label>
      </div>

      <label className="mt-4 flex items-start gap-3 text-sm text-charcoal/75">
        <input
          type="checkbox"
          name="consent"
          checked={values.consent}
          onChange={(e) => update("consent", e.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
          className="mt-1 h-4 w-4 rounded border-charcoal/30 accent-emerald"
        />
        <span>
          I agree that NasrGrow may contact me about this enquiry. <span className="text-red-600">*</span>
          {fieldError("consent")}
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {serverMessage || "Please fix the highlighted fields and try again."}
        </p>
      )}

      {status === "success" && (
        <div role="status" className="mt-4 rounded-xl border border-emerald/25 bg-mint px-4 py-3 text-sm text-forest">
          <p className="font-bold">Thank you — enquiry sent.</p>
          <p className="mt-1 leading-6">
            {serverMessage} Call or WhatsApp{" "}
            <a className="font-semibold text-emerald underline" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}

      {TURNSTILE_SITE_KEY ? <div ref={turnstileRef} className="mt-4" /> : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 w-full rounded-full bg-amber px-6 py-3.5 font-semibold text-forest shadow-card transition hover:bg-amber-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-amber/60 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting"
          ? "Sending your enquiry…"
          : isAudit
            ? "Request my free audit"
            : "Request free consultation"}
      </button>
      <p className="mt-3 text-center text-xs leading-5 text-charcoal/55">
        No fake score and no obligation. Your enquiry is emailed to NasrGrow once email delivery is configured.
      </p>
    </form>
  );
}
