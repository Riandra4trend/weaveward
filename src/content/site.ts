// Company facts shown across the site. Values left empty are open questions in the
// PRD; the UI hides anything that is empty, and the admin dashboard lists what is
// still missing before launch. Nothing here may be invented.

export const site = {
  name: "Weaveward",
  // TODO(owner): registered legal name, e.g. "PT ...", used in the footer and legal pages.
  legalName: "Weaveward",
  tagline: "Software and AI built around the way your business runs",
  description:
    "Weaveward designs and builds web apps, mobile apps, business systems, AI and computer vision for companies in Indonesia.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en",
  timeZone: "Asia/Jakarta",
  // TODO(owner): office address exactly as on the Google Business Profile.
  address: {
    street: "",
    locality: "",
    region: "",
    postalCode: "",
    country: "ID",
  },
  // TODO(owner): public profiles; leave empty to hide.
  social: {
    linkedin: "",
    instagram: "",
    github: "",
  },
  // Defaults for the contact person card; the live values are edited in /admin/settings.
  contactDefaults: {
    name: "Weaveward Team",
    role: "Project consultation",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    officeHours: "Monday to Friday, 09:00 to 17:00 WIB",
  },
  // Public team inboxes, listed in the footer and the organisation schema.
  email: "business@weaveward.com",
  emails: [
    { label: "New projects", contactType: "sales", address: "sales@weaveward.com" },
    { label: "General business", contactType: "customer service", address: "business@weaveward.com" },
    { label: "Partnerships", contactType: "partnerships", address: "partnership@weaveward.com" },
    { label: "Client support", contactType: "technical support", address: "support@weaveward.com" },
  ],
  whatsappMessage: "Hi Weaveward, I would like to discuss a project.",
} as const;

export type Site = typeof site;

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formattedAddress(): string {
  const a = site.address;
  return [a.street, a.locality, a.region, a.postalCode].filter(Boolean).join(", ");
}

/** Click-to-chat link; null when no number is configured, so callers can hide the button. */
export function whatsappLink(number: string, message: string = site.whatsappMessage): string | null {
  const digits = number.replace(/\D/g, "").replace(/^0/, "62");
  if (digits.length < 9) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
