import type { TMarketplaceEmailLog } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatBytes, formatNumber } from "../../_utils/format";

export const attachmentSummary = (email: TMarketplaceEmailLog): string =>
	email.attachmentCount > 0
		? fillTemplate(MARKETPLACE_MESSAGE.ADMIN_DELIVERIES.ATTACHMENTS_VALUE, {
				count: formatNumber(email.attachmentCount),
				size: formatBytes(email.attachmentBytes),
			})
		: MARKETPLACE_MESSAGE.ADMIN.NONE;
