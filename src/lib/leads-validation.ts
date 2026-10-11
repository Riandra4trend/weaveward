import { z } from "zod";
import { SERVICE_SLUGS } from "@/content/types";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: z.string().trim().max(160).optional().default(""),
  email: z.email("Please enter a valid email address.").trim().max(254),
  whatsapp: z.string().trim().min(9, "Please enter a valid WhatsApp number.").max(25)
    .refine((value) => /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 9 && value.replace(/\D/g, "").length <= 15,
      "Please enter a valid WhatsApp number, including your country code."),
  service: z.enum([...SERVICE_SLUGS, "other"], { error: "Please choose a service." }),
  budget: z.enum(["", "under-25m", "25m-75m", "75m-150m", "150m-plus", "not-sure"]).optional().default(""),
  message: z.string().trim().min(20, "Tell us a little more about your project (at least 20 characters).").max(5000),
  consent: z.literal(true, { error: "Please agree to be contacted about your project." }),
  website: z.string().max(200).optional().default(""),
  turnstileToken: z.string().max(2048).optional().default(""),
  source: z.string().max(500).optional().default("/contact"),
  utm: z.record(z.string(), z.string().max(200)).optional().default({}),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type StoredLead = Omit<LeadInput, "website" | "turnstileToken"> & {
  id: string;
  createdAt: number;
  status: "New";
  ipHash: string;
};

/** The adapter may normalise a local HTTP request URL to HTTPS. Match the
 * original Host authority as Next.js does for server-action origin validation. */
export function allowedLeadOrigin(origin: string | null, requestUrl: string, host: string | null, configuredUrl?: string) {
  if (!origin) return false;
  try {
    const submitted = new URL(origin);
    if (!["http:", "https:"].includes(submitted.protocol) || submitted.origin !== origin) return false;
    if (submitted.origin === new URL(requestUrl).origin) return true;
    if (host && submitted.host.toLowerCase() === host.trim().toLowerCase()) return true;
    return Boolean(configuredUrl && submitted.origin === new URL(configuredUrl).origin);
  } catch { return false; }
}

/** Store attribution only; discard unknown keys and URLs from other origins. */
export function cleanAttribution(input: LeadInput, origin: string) {
  let source = "/contact";
  try {
    const url = new URL(input.source, origin);
    if (url.origin === origin) source = url.pathname.slice(0, 500);
  } catch { /* The form still works if source attribution is malformed. */ }
  const utm = Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
      .filter((key) => typeof input.utm[key] === "string")
      .map((key) => [key, input.utm[key].slice(0, 200)]),
  );
  return { source, utm };
}
