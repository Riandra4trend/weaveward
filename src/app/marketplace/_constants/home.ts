import type { TFaq } from "@/content/types";
import { MARKETPLACE_MESSAGE } from "@/messages";

const HOME = MARKETPLACE_MESSAGE.HOME;

export const HOME_DOM_ID = {
	TITLE: "marketplace-title",
	SEARCH: "marketplace-search",
	CATEGORIES: "marketplace-categories",
	FEATURED: "marketplace-featured",
	POPULAR: "marketplace-popular",
	RECENT: "marketplace-recent",
	EMPTY: "marketplace-empty",
	EMPTY_TITLE: "marketplace-empty-title",
	STEPS: "marketplace-steps",
	LICENSE: "marketplace-license",
	LICENSE_TITLE: "marketplace-license-title",
	FAQ: "marketplace-faq",
} as const;

export type THomeOffer = {
	title: string;
	body: string;
};

export const HOME_OFFERS: readonly THomeOffer[] = [
	{ title: HOME.OFFER_DESIGN_TITLE, body: HOME.OFFER_DESIGN_BODY },
	{ title: HOME.OFFER_SOURCE_TITLE, body: HOME.OFFER_SOURCE_BODY },
	{ title: HOME.OFFER_BUNDLE_TITLE, body: HOME.OFFER_BUNDLE_BODY },
];

export const HOME_STEPS: readonly THomeOffer[] = [
	{ title: HOME.STEP_ONE_TITLE, body: HOME.STEP_ONE_BODY },
	{ title: HOME.STEP_TWO_TITLE, body: HOME.STEP_TWO_BODY },
	{ title: HOME.STEP_THREE_TITLE, body: HOME.STEP_THREE_BODY },
];

export const HOME_FAQS: readonly TFaq[] = [
	{ question: HOME.FAQ_DESIGN_QUESTION, answer: HOME.FAQ_DESIGN_ANSWER },
	{ question: HOME.FAQ_SOURCE_QUESTION, answer: HOME.FAQ_SOURCE_ANSWER },
	{ question: HOME.FAQ_DELIVERY_QUESTION, answer: HOME.FAQ_DELIVERY_ANSWER },
	{ question: HOME.FAQ_PAYMENT_QUESTION, answer: HOME.FAQ_PAYMENT_ANSWER },
	{ question: HOME.FAQ_LICENSE_QUESTION, answer: HOME.FAQ_LICENSE_ANSWER },
	{
		question: HOME.FAQ_AVAILABILITY_QUESTION,
		answer: HOME.FAQ_AVAILABILITY_ANSWER,
	},
];
