import { nameInSentence } from "@/components/company-page/name-in-sentence";
import type { TService } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

const CONTACT_SERVICE_QUERY = "?service=";

export const serviceContactHref = (service: TService): string =>
	`${ROUTE.CONTACT}${CONTACT_SERVICE_QUERY}${service.slug}`;

export const serviceCtaDescription = (service: TService): string =>
	`${SERVICE_MESSAGE.DETAIL_CTA_LEAD} ${nameInSentence(service.name)} ${SERVICE_MESSAGE.DETAIL_CTA_TAIL}`;
