import { site } from "@/content/site";

// Enquiries (chat box and contact form) are posted to public/api/contact.php, which emails them.
// That needs PHP, so it works on Hostinger but not on GitHub Pages. Builds can override the URL with
// NEXT_PUBLIC_FORM_ENDPOINT; setting it to an empty string opens the visitor's email app instead.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? `${BASE}/api/contact.php`;

export type Enquiry = {
  name: string;
  email: string;
  message: string;
  service?: string;
  phone?: string;
  company?: string;
  source: "chat" | "contact form";
};

export type SendResult = "sent" | "mailto" | "rate" | "error";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function mailtoFor(e: Enquiry) {
  const lines = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    e.phone && `Phone: ${e.phone}`,
    e.company && `Company: ${e.company}`,
    e.service && `Service: ${e.service}`,
    "",
    e.message,
  ].filter((l): l is string => typeof l === "string");
  const subject = `Website enquiry${e.service ? `: ${e.service}` : ""}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export async function sendEnquiry(e: Enquiry, honeypot = ""): Promise<SendResult> {
  if (!ENDPOINT) {
    window.location.href = mailtoFor(e);
    return "mailto";
  }
  const data = new FormData();
  for (const [k, v] of Object.entries(e)) if (v) data.append(k, v);
  if (honeypot) data.append("company_website", honeypot);
  try {
    const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (res.status === 429) return "rate";
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && json?.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}
