import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplaceCustomerPath,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import {
	EMAIL_TEMPLATE,
	ENTITLEMENT_KIND,
	MARKETPLACE_LOG_EVENT,
	type TEntitlementKind,
} from "../constants";
import { fillMessage } from "../email/format";
import { sendMarketplaceEmail } from "../email/send";
import {
	ownerTaskEmail,
	type TOwnerTaskEmailInput,
} from "../email/templates/notice";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import type { TFulfilmentDeps } from "./deps";
import type { TOrderContext } from "./order-context";
import { FULFILMENT_REASON } from "./outcome";

export type TMissingFile = {
	productName: string;
	kind: TEntitlementKind;
};

const COPY = MARKETPLACE_MESSAGE.EMAIL_DELIVERY;
const KEY_SEPARATOR = "-";

const notifyOwner = async (
	deps: TFulfilmentDeps,
	input: TOwnerTaskEmailInput,
	idempotencyKey: string,
	orderId: string | null,
	customerId: string | null,
	now: number,
): Promise<void> => {
	const to = deps.settings.notificationEmail;
	if (!to) {
		logger.warn(MARKETPLACE_LOG_EVENT.MISCONFIGURED, {
			reason: MARKETPLACE_LOG_EVENT.DELIVERY_MANUAL,
			orderId,
		});
		return;
	}
	await sendMarketplaceEmail(
		deps.db,
		{
			...ownerTaskEmail(input),
			to,
			template: EMAIL_TEMPLATE.OWNER_TASK,
			idempotencyKey,
			orderId,
			customerId,
		},
		now,
		deps.mailer,
	);
};

export const notifyMissingFiles = async (
	deps: TFulfilmentDeps,
	context: TOrderContext,
	missing: readonly TMissingFile[],
	idempotencyKey: string,
	now: number,
): Promise<void> => {
	if (A.isEmpty(missing)) {
		return;
	}
	logger.warn(MARKETPLACE_LOG_EVENT.DELIVERY_MANUAL, {
		orderId: context.order.id,
		reason: FULFILMENT_REASON.FILE_MISSING,
		files: A.length(missing),
	});
	const number = context.order.orderNumber;
	await notifyOwner(
		deps,
		{
			subject: fillMessage(COPY.OWNER_MISSING_FILE_SUBJECT, { number }),
			heading: COPY.OWNER_MISSING_FILE_HEADING,
			body: COPY.OWNER_MISSING_FILE_BODY,
			lines: A.map(missing, (file: TMissingFile): string =>
				fillMessage(COPY.OWNER_MISSING_FILE_LINE, {
					product: file.productName,
					kind:
						file.kind === ENTITLEMENT_KIND.DESIGN
							? COPY.KIND_DESIGN
							: COPY.KIND_SOURCE,
				}),
			),
			actionUrl: `${deps.settings.siteOrigin}${adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.DELIVERIES)}`,
		},
		`${idempotencyKey}${KEY_SEPARATOR}${FULFILMENT_REASON.FILE_MISSING}`,
		context.order.id,
		context.order.customerId,
		now,
	);
};

export const notifyDeletionRequest = (
	deps: TFulfilmentDeps,
	customer: TMarketplaceCustomerSummary,
	reason: string,
	now: number,
): Promise<void> =>
	notifyOwner(
		deps,
		{
			subject: COPY.OWNER_DELETION_SUBJECT,
			heading: COPY.OWNER_DELETION_HEADING,
			body: COPY.OWNER_DELETION_BODY,
			lines: reason
				? [fillMessage(COPY.OWNER_DELETION_REASON, { reason })]
				: [],
			actionUrl: `${deps.settings.siteOrigin}${adminMarketplaceCustomerPath(customer.id)}`,
		},
		`${customer.id}${KEY_SEPARATOR}${EMAIL_TEMPLATE.OWNER_TASK}${KEY_SEPARATOR}${now}`,
		null,
		customer.id,
		now,
	);
