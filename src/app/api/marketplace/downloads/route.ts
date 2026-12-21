import { handleRoute } from "@/lib/http";
import { requireCustomerSession } from "@/lib/marketplace/auth/current-customer";
import {
	accountContext,
	accountJson,
	readAccountInput,
} from "@/lib/marketplace/auth/http";
import {
	RATE_SUBJECT,
	reserveAuthAttempt,
} from "@/lib/marketplace/auth/rate-limit";
import { downloadRequestSchema } from "@/lib/marketplace/auth/schema";
import { requireMarketplaceOrigin } from "@/lib/marketplace/checkout/request-guard";
import {
	MARKETPLACE_RATE_BUCKET,
	MARKETPLACE_RATE_LIMIT,
} from "@/lib/marketplace/constants";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { fulfilmentSettings } from "@/lib/marketplace/fulfilment/deps";
import { issueCustomerDownload } from "@/lib/marketplace/fulfilment/download";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";

export const dynamic = "force-dynamic";

export const POST = async (request: Request): Promise<Response> => {
	const context = accountContext(
		MARKETPLACE_ACCOUNT_API_ROUTE.DOWNLOADS,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		requireMarketplaceOrigin(request);
		const session = await requireCustomerSession(request);
		const input = await readAccountInput(request, downloadRequestSchema);
		const db = await marketplaceDatabase();
		const now = Date.now();
		await reserveAuthAttempt(
			db,
			MARKETPLACE_RATE_BUCKET.DOWNLOAD,
			MARKETPLACE_RATE_LIMIT.DOWNLOAD,
			[{ subject: RATE_SUBJECT.EMAIL, value: session.customer.email }],
			now,
		);
		const link = await issueCustomerDownload(
			db,
			{ ...fulfilmentSettings(), siteOrigin: new URL(request.url).origin },
			session.customerId,
			input.entitlementId,
			now,
		);
		return accountJson(link, HTTP_STATUS.OK);
	});
};
