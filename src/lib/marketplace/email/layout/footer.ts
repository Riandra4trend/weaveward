import { CONTACT_EMAIL, site } from "@/content/site";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { fillMessage } from "../format";
import { EMAIL_LOGO } from "./theme";

export type TEmailFooterLink = {
	label: string;
	href: string;
};

const COPY = MARKETPLACE_MESSAGE.EMAIL;

export const EMAIL_SUPPORT_ADDRESS = CONTACT_EMAIL.SUPPORT;

export const emailCompanyLine = (): string =>
	fillMessage(COPY.FOOTER_COMPANY, { company: site.legalName });

export const emailLogoUrl = (origin: string): string =>
	`${origin}${EMAIL_LOGO.PATH}`;

export const emailHomeUrl = (origin: string): string =>
	`${origin}${ROUTE.MARKETPLACE}`;

export const emailFooterLinks = (
	origin: string,
): readonly TEmailFooterLink[] => [
	{ label: COPY.FOOTER_LINK_MARKETPLACE, href: emailHomeUrl(origin) },
	{
		label: COPY.FOOTER_LINK_LICENSES,
		href: `${origin}${ROUTE.MARKETPLACE_LICENSES}`,
	},
	{
		label: COPY.FOOTER_LINK_ACCOUNT,
		href: `${origin}${ROUTE.MARKETPLACE_ACCOUNT}`,
	},
	{ label: COPY.FOOTER_LINK_PRIVACY, href: `${origin}${ROUTE.PRIVACY}` },
];
