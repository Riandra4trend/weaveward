import { A, pipe, S } from "@mobily/ts-belt";

export const SITE_URL_DEFAULT = "https://weaveward.com";

export const SITE_DOMAIN = "weaveward.com";

export const CONTACT_EMAIL = {
	BUSINESS: "business@weaveward.com",
	SALES: "sales@weaveward.com",
	PARTNERSHIP: "partnership@weaveward.com",
	SUPPORT: "support@weaveward.com",
} as const;

export type TContactEmail = (typeof CONTACT_EMAIL)[keyof typeof CONTACT_EMAIL];

export const CONTACT_CHANNEL = {
	BUSINESS: "business",
	SALES: "sales",
	PARTNERSHIP: "partnership",
	SUPPORT: "support",
} as const;

export type TContactChannel =
	(typeof CONTACT_CHANNEL)[keyof typeof CONTACT_CHANNEL];

export type TContactChannelInfo = {
	channel: TContactChannel;
	email: TContactEmail;
	label: string;
	description: string;
	schemaContactType: string;
};

export const CONTACT_CHANNELS: readonly TContactChannelInfo[] = [
	{
		channel: CONTACT_CHANNEL.SALES,
		email: CONTACT_EMAIL.SALES,
		label: "New projects",
		description: "Project enquiries, estimates and discovery workshops.",
		schemaContactType: "sales",
	},
	{
		channel: CONTACT_CHANNEL.BUSINESS,
		email: CONTACT_EMAIL.BUSINESS,
		label: "General business",
		description: "Company questions, procurement and documents.",
		schemaContactType: "customer service",
	},
	{
		channel: CONTACT_CHANNEL.PARTNERSHIP,
		email: CONTACT_EMAIL.PARTNERSHIP,
		label: "Partnerships",
		description: "Technology, agency and referral partnerships.",
		schemaContactType: "partnerships",
	},
	{
		channel: CONTACT_CHANNEL.SUPPORT,
		email: CONTACT_EMAIL.SUPPORT,
		label: "Client support",
		description: "Help with a system we built or maintain for you.",
		schemaContactType: "technical support",
	},
];

const trimTrailingSlash = (value: string): string => value.replace(/\/$/, "");

export const site = {
	name: "Weaveward",
	legalName: "Weaveward",
	tagline: "Software and AI built around the way your business runs",
	description:
		"Weaveward designs and builds web apps, mobile apps, business systems, AI and computer vision for companies in Indonesia.",
	url: trimTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL_DEFAULT),
	locale: "en",
	timeZone: "Asia/Jakarta",
	email: CONTACT_EMAIL.BUSINESS,
	address: {
		street: "",
		locality: "",
		region: "",
		postalCode: "",
		country: "ID",
	},
	social: {
		linkedin: "",
		instagram: "",
		github: "",
	},
	contactDefaults: {
		name: "Weaveward Team",
		role: "Project consultation",
		whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
		email: CONTACT_EMAIL.SALES,
		officeHours: "Monday to Friday, 09:00 to 17:00 WIB",
	},
	whatsappMessage: "Hi Weaveward, I would like to discuss a project.",
} as const;

export type TSite = typeof site;

const SLASH = "/";
const INDONESIA_PREFIX = "62";
const LEADING_ZERO = /^0/;
const NON_DIGITS = /\D/g;
const MIN_PHONE_DIGITS = 9;
const WHATSAPP_BASE = "https://wa.me/";
const ADDRESS_SEPARATOR = ", ";

export const absoluteUrl = (path = SLASH): string =>
	`${site.url}${path.startsWith(SLASH) ? path : `${SLASH}${path}`}`;

export const formattedAddress = (): string =>
	pipe(
		[
			site.address.street,
			site.address.locality,
			site.address.region,
			site.address.postalCode,
		],
		A.filter((part: string) => !S.isEmpty(part)),
		A.join(ADDRESS_SEPARATOR),
	);

export const whatsappLink = (
	number: string,
	message: string = site.whatsappMessage,
): string | null => {
	const digits = number
		.replace(NON_DIGITS, "")
		.replace(LEADING_ZERO, INDONESIA_PREFIX);
	return digits.length < MIN_PHONE_DIGITS
		? null
		: `${WHATSAPP_BASE}${digits}?text=${encodeURIComponent(message)}`;
};

export const publicSameAs = (): readonly string[] =>
	A.filter(
		[site.social.linkedin, site.social.instagram, site.social.github],
		(url: string) => !S.isEmpty(url),
	);
