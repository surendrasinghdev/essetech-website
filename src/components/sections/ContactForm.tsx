"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { serviceList, site } from "@/content/site";
import { BtnChip } from "@/components/ui/Button";

// Static hosting has no server: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree form URL) at build
// time to post submissions there. Without it, the form opens the visitor's email app, pre-filled.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

const field =
  "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-[15px] text-white outline-none transition-colors placeholder-shown:pt-4 placeholder:text-transparent focus:border-signal/60 focus:bg-signal/[0.04] user-invalid:border-alert/60";
const label =
  "pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fog transition-all peer-placeholder-shown:top-[1.05rem] peer-placeholder-shown:font-sans peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-signal-soft";

function Field({ name, text, type = "text", required, autoComplete }: { name: string; text: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div className="relative">
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={text} className={field} />
      <label htmlFor={name} className={label}>
        {text}
        {required && <span className="text-signal"> *</span>}
      </label>
    </div>
  );
}

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company_website")) return; // honeypot
    if (!ENDPOINT) {
      const body = ["name", "email", "phone", "company", "service", "message"]
        .map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${data.get(k) ?? ""}`)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry: ${data.get("service") || "General"}`)}&body=${encodeURIComponent(body)}`;
      setState("sent");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="hud relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-ink-800 to-ink-900 p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {state === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
            <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
              <circle cx="48" cy="48" r="44" fill="none" stroke="#3aa0d1" strokeOpacity=".25" />
              <motion.circle cx="48" cy="48" r="44" fill="none" stroke="#3aa0d1" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} style={{ rotate: -90, transformOrigin: "48px 48px" }} />
              <motion.path d="m30 49 12 12 25-26" fill="none" stroke="#8fd3f2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.6 }} />
            </svg>
            <h3 className="mt-6 font-display text-2xl font-medium">{ENDPOINT ? "Message received" : "Almost there"}</h3>
            <p className="mt-3 max-w-sm text-mist">
              {ENDPOINT
                ? "Thank you. A specialist will get back to you shortly."
                : `Your email app should open with your message ready to send to ${site.email}.`}
            </p>
            <button type="button" onClick={() => setState("idle")} className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-signal-soft hover:text-white">
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
            <Field name="name" text="Full name" required autoComplete="name" />
            <Field name="email" text="Email address" type="email" required autoComplete="email" />
            <Field name="phone" text="Phone number" type="tel" autoComplete="tel" />
            <Field name="company" text="Company name" autoComplete="organization" />
            <div className="relative sm:col-span-2">
              <select id="service" name="service" required defaultValue="" className="w-full appearance-none rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-[15px] text-white outline-none transition-colors focus:border-signal/60 [&:invalid]:text-fog">
                <option value="" disabled>Select a service…</option>
                {serviceList.map((s) => (
                  <option key={s.slug} value={s.title} className="bg-ink-900 text-white">{s.title}</option>
                ))}
                <option value="Other / not sure" className="bg-ink-900 text-white">Other / not sure</option>
              </select>
              <label htmlFor="service" className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fog">
                Service required<span className="text-signal"> *</span>
              </label>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 10 10" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-fog"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            </div>
            <div className="relative sm:col-span-2">
              <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${field} resize-y`} />
              <label htmlFor="message" className={label}>
                How can we help?<span className="text-signal"> *</span>
              </label>
            </div>
            {/* honeypot for bots */}
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-fog">
                <span className="mr-1.5 inline-block size-1.5 rounded-full bg-signal align-middle" />
                Your details are only used to respond to your enquiry.
              </p>
              <button type="submit" disabled={state === "sending"} className="btn btn-primary disabled:opacity-60">
                <span>{state === "sending" ? "Sending…" : "Submit request"}</span>
                <BtnChip />
              </button>
            </div>
            {state === "error" && (
              <p role="alert" className="text-sm text-alert sm:col-span-2">
                Something went wrong. Please email us at {site.email} or call {site.phone}.
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
