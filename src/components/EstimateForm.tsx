"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SERVICES } from "@/data/services";
import { pushDataLayer, readLandingInfo, readUtmParams } from "@/lib/tracking";

const PROPERTY_TYPES = [
  "Single-Family Home",
  "Townhouse / Condo",
  "Multi-Family Property",
  "Commercial Building",
  "Other",
];

const CONTACT_METHODS = ["Phone", "Email", "Text Message"] as const;

type FormValues = {
  fullName: string;
  phone: string;
  email: string;
  zip: string;
  propertyType: string;
  serviceNeeded: string;
  description: string;
  contactMethod: string;
};

const EMPTY: FormValues = {
  fullName: "",
  phone: "",
  email: "",
  zip: "",
  propertyType: "",
  serviceNeeded: "",
  description: "",
  contactMethod: "",
};

function validate(values: FormValues, compact: boolean): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }
  if (!compact) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!/^\d{5}(-\d{4})?$/.test(values.zip.trim())) {
      errors.zip = "Please enter a valid 5-digit ZIP code.";
    }
    if (!values.propertyType) {
      errors.propertyType = "Please choose a property type.";
    }
    if (!values.contactMethod) {
      errors.contactMethod = "Please choose how we should reach you.";
    }
  } else {
    if (!/^\d{5}(-\d{4})?$/.test(values.zip.trim())) {
      errors.zip = "Please enter a valid 5-digit ZIP code.";
    }
  }
  if (!values.serviceNeeded) {
    errors.serviceNeeded = "Please choose the roofing service you need.";
  }
  return errors;
}

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/30";
const labelCls = "mb-1.5 block text-sm font-semibold text-navy";
const errorCls = "mt-1 text-sm font-medium text-red-600";

/**
 * Estimate request form.
 *
 * - Full variant: all fields (used on /get-a-free-estimate and /contact).
 * - Compact variant: name, phone, ZIP, service (used in the homepage
 *   inspection CTA). Both validate client-side and redirect to /thank-you.
 * - UTM parameters + landing page are captured into hidden fields on load.
 * - A honeypot field ("website") is present for spam-protection readiness:
 *   it is hidden from real users; if it is filled, the submission is
 *   treated as spam and no lead is recorded (the visitor still sees the
 *   thank-you page so bots cannot tell).
 * - No backend is wired yet: on submit the lead is logged to the dataLayer
 *   (guarded — no-ops without GTM) and the visitor is sent to /thank-you.
 *   See README.md "LeadSmart integration" for wiring the backend.
 */
export function EstimateForm({
  variant = "full",
  defaultService = "",
}: {
  variant?: "full" | "compact";
  defaultService?: string;
}) {
  const compact = variant === "compact";
  const router = useRouter();
  const [values, setValues] = useState<FormValues>({ ...EMPTY, serviceNeeded: defaultService });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [landing, setLanding] = useState({ landingPage: "", referrer: "" });

  // Capture UTM + landing info once, client-side (keeps the page static).
  useEffect(() => {
    setUtm(readUtmParams());
    setLanding(readLandingInfo());
  }, []);

  function set<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values, compact);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    // Honeypot filled = bot: show the thank-you page, record nothing.
    if (honeypot.trim() !== "") {
      router.push("/thank-you");
      return;
    }
    pushDataLayer({
      event: "lead_form_submit",
      form_variant: variant,
      service_needed: values.serviceNeeded,
      property_type: values.propertyType || "not provided",
      contact_method: values.contactMethod || "not provided",
      zip: values.zip,
      ...utm,
      landing_page: landing.landingPage,
      referrer: landing.referrer,
    });
    router.push("/thank-you");
  }

  const field = (
    name: keyof FormValues,
    label: string,
    input: React.ReactNode,
    required = true,
  ) => (
    <div>
      <label htmlFor={`est-${name}`} className={labelCls}>
        {label} {required && <span className="text-orange" aria-hidden="true">*</span>}
      </label>
      {input}
      {errors[name] && (
        <p id={`est-${name}-error`} className={errorCls} role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Request a free roofing estimate">
      {/* Honeypot — hidden from real users (spam-protection readiness). */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 overflow-hidden">
        <label htmlFor="est-website">Leave this field empty</label>
        <input
          id="est-website"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* UTM + landing info, captured for the lead payload. */}
      {Object.entries(utm).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} readOnly />
      ))}
      <input type="hidden" name="landing_page" value={landing.landingPage} readOnly />
      <input type="hidden" name="referrer" value={landing.referrer} readOnly />

      <div className={`grid gap-5 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        {field(
          "fullName",
          "Full Name",
          <input
            id="est-fullName"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            className={inputCls}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "est-fullName-error" : undefined}
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
          />,
        )}
        {field(
          "phone",
          "Phone Number",
          <input
            id="est-phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            className={inputCls}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "est-phone-error" : undefined}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
          />,
        )}
        {!compact &&
          field(
            "email",
            "Email Address",
            <input
              id="est-email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              className={inputCls}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "est-email-error" : undefined}
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
            />,
          )}
        {field(
          "zip",
          "Property ZIP Code",
          <input
            id="est-zip"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="75001"
            className={inputCls}
            aria-invalid={!!errors.zip}
            aria-describedby={errors.zip ? "est-zip-error" : undefined}
            value={values.zip}
            onChange={(e) => set("zip", e.target.value)}
          />,
        )}
        {!compact &&
          field(
            "propertyType",
            "Property Type",
            <select
              id="est-propertyType"
              className={inputCls}
              aria-invalid={!!errors.propertyType}
              aria-describedby={errors.propertyType ? "est-propertyType-error" : undefined}
              value={values.propertyType}
              onChange={(e) => set("propertyType", e.target.value)}
            >
              <option value="">Select property type…</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>,
          )}
        {field(
          "serviceNeeded",
          "Roofing Service Needed",
          <select
            id="est-serviceNeeded"
            className={inputCls}
            aria-invalid={!!errors.serviceNeeded}
            aria-describedby={errors.serviceNeeded ? "est-serviceNeeded-error" : undefined}
            value={values.serviceNeeded}
            onChange={(e) => set("serviceNeeded", e.target.value)}
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>,
        )}
        {!compact && (
          <div className="sm:col-span-2">
            {field(
              "description",
              "Project Description",
              <textarea
                id="est-description"
                rows={4}
                placeholder="Tell us about your roof — what is happening, when it started, and anything you have noticed…"
                className={inputCls}
                value={values.description}
                onChange={(e) => set("description", e.target.value)}
              />,
              false,
            )}
          </div>
        )}
        {!compact && (
          <fieldset className="sm:col-span-2">
            <legend className={labelCls}>
              Preferred Contact Method <span className="text-orange" aria-hidden="true">*</span>
            </legend>
            <div className="flex flex-wrap gap-4">
              {CONTACT_METHODS.map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
                  <input
                    type="radio"
                    name="contactMethod"
                    value={m}
                    checked={values.contactMethod === m}
                    onChange={() => set("contactMethod", m)}
                    className="h-4 w-4 accent-[#F47B20]"
                  />
                  {m}
                </label>
              ))}
            </div>
            {errors.contactMethod && (
              <p id="est-contactMethod-error" className={errorCls} role="alert">
                {errors.contactMethod}
              </p>
            )}
          </fieldset>
        )}
      </div>

      <button
        type="submit"
        className={`mt-6 w-full rounded-full px-7 py-3.5 text-base font-bold text-white shadow-lg transition ${
          compact ? "bg-navy hover:bg-navy-dark" : "bg-orange hover:bg-orange-dark"
        }`}
      >
        {compact ? "Get My Free Estimate" : "Request My Free Estimate"}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Free &amp; no obligation. Your information is used only to arrange your estimate.
      </p>
    </form>
  );
}
