import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import { EMAIL_STATUS, EMAIL_TEMPLATE } from "../constants";
import { sendMarketplaceEmail } from "../email/send";
import { productUpdateEmail } from "../email/templates/notice";
import { marketplaceNotFound } from "../errors";
import { getProductById } from "../repository/products";
import type { TMarketplaceRelease } from "../schema/fulfilment";
import type { TFulfilmentDeps } from "./deps";
import { listReleaseRecipients } from "./queries";

const KEY_SEPARATOR = "-";

export const sendReleaseEmails = async (
	deps: TFulfilmentDeps,
	release: TMarketplaceRelease,
	now: number,
): Promise<number> => {
	const product = await getProductById(deps.db, release.productId);
	if (!product) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.PRODUCT_NOT_FOUND);
	}
	const actionUrl = `${deps.settings.siteOrigin}${marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.UPDATES)}`;
	let sent = 0;
	for (const recipient of await listReleaseRecipients(deps.db, product.id)) {
		const outcome = await sendMarketplaceEmail(
			deps.db,
			{
				...productUpdateEmail({
					name: recipient.name ?? "",
					productName: product.name,
					version: release.version,
					notes: release.notes,
					actionUrl,
				}),
				to: recipient.email,
				template: EMAIL_TEMPLATE.PRODUCT_UPDATE,
				idempotencyKey: `${release.id}${KEY_SEPARATOR}${recipient.email}`,
				customerId: recipient.customer_id,
			},
			now,
			deps.mailer,
		);
		sent += outcome.status === EMAIL_STATUS.SENT ? 1 : 0;
	}
	return sent;
};
