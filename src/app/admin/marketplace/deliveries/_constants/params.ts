import { PAGE_PARAM } from "../../_utils/search-params";

export const DELIVERY_PARAM = {
	STATUS: "status",
	KIND: "kind",
	PAGE: PAGE_PARAM,
} as const;

export const EMAIL_PARAM = {
	STATUS: "emailStatus",
	TEMPLATE: "template",
	PAGE: "emailPage",
} as const;

export const DELIVERIES_SECTION_ID = {
	DELIVERIES: "deliveries-list",
	EMAILS: "emails-list",
} as const;
