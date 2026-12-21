import { services } from "@/content/services";
import {
	CONTACT_CHANNELS,
	site,
	type TContactChannelInfo,
	whatsappLink,
} from "@/content/site";
import type { TService } from "@/content/types";
import { FOOTER_MESSAGE } from "@/messages";
import { ROUTE, servicePath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";

const MAILTO = "mailto:";

export type TFooterLink = {
	href: string;
	label: string;
};

export type TFooterEmail = TFooterLink & {
	email: string;
};

export const FOOTER_SERVICE_LINKS: readonly TFooterLink[] = A.map(
	services,
	(service: TService): TFooterLink => ({
		href: servicePath(service.slug),
		label: service.name,
	}),
);

export const FOOTER_EXPLORE_LINKS: readonly TFooterLink[] = [
	{ href: ROUTE.WORK, label: FOOTER_MESSAGE.WORK },
	{ href: ROUTE.INDUSTRIES, label: FOOTER_MESSAGE.INDUSTRIES },
	{ href: ROUTE.ARTICLES, label: FOOTER_MESSAGE.ARTICLES },
	{ href: ROUTE.ABOUT, label: FOOTER_MESSAGE.ABOUT },
	{ href: ROUTE.MARKETPLACE, label: FOOTER_MESSAGE.MARKETPLACE },
	{ href: ROUTE.CONTACT, label: FOOTER_MESSAGE.CONTACT },
];

export const FOOTER_LEGAL_LINKS: readonly TFooterLink[] = [
	{ href: ROUTE.PRIVACY, label: FOOTER_MESSAGE.PRIVACY },
	{ href: ROUTE.TERMS, label: FOOTER_MESSAGE.TERMS },
];

export const FOOTER_EMAILS: readonly TFooterEmail[] = A.map(
	CONTACT_CHANNELS,
	(channel: TContactChannelInfo): TFooterEmail => ({
		href: `${MAILTO}${channel.email}`,
		label: `${channel.label}${FOOTER_MESSAGE.EMAIL_LABEL_SEPARATOR}`,
		email: channel.email,
	}),
);

export const FOOTER_WHATSAPP_HREF: string | null = whatsappLink(
	site.contactDefaults.whatsapp,
);

export const copyrightYear = (): number => new Date().getFullYear();
