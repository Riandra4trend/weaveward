import { match } from "ts-pattern";
import { handleRoute } from "@/lib/http";
import {
	ACCOUNT_HEADER,
	ACCOUNT_PRIVATE_HEADERS,
	ACCOUNT_REDIRECT_STATUS,
	accountContext,
} from "@/lib/marketplace/auth/http";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { fulfilmentSettings } from "@/lib/marketplace/fulfilment/deps";
import {
	DOWNLOAD_REJECTION,
	downloadContentType,
	resolveDownload,
	type TDownloadRejection,
} from "@/lib/marketplace/fulfilment/download";
import { marketplaceFileStorage } from "@/lib/marketplace/storage";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import {
	MARKETPLACE_ACCOUNT_API_ROUTE,
	MARKETPLACE_ACCOUNT_NOTICE,
	marketplaceNoticePath,
	type TMarketplaceAccountNotice,
} from "@/shared/marketplace-account-routes";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";

export const dynamic = "force-dynamic";

type TDownloadRouteProps = {
	params: Promise<{ token: string }>;
};

const NOSNIFF = "nosniff";
const DISPOSITION_PREFIX = 'attachment; filename="';
const DISPOSITION_SUFFIX = '"';

const noticeFor = (rejection: TDownloadRejection): TMarketplaceAccountNotice =>
	match(rejection)
		.with(
			DOWNLOAD_REJECTION.EXPIRED,
			(): TMarketplaceAccountNotice =>
				MARKETPLACE_ACCOUNT_NOTICE.DOWNLOAD_EXPIRED,
		)
		.with(
			DOWNLOAD_REJECTION.INVALID,
			DOWNLOAD_REJECTION.UNAVAILABLE,
			DOWNLOAD_REJECTION.RATE_LIMITED,
			(): TMarketplaceAccountNotice =>
				MARKETPLACE_ACCOUNT_NOTICE.DOWNLOAD_UNAVAILABLE,
		)
		.exhaustive();

export const GET = async (
	request: Request,
	props: TDownloadRouteProps,
): Promise<Response> => {
	const context = accountContext(
		MARKETPLACE_ACCOUNT_API_ROUTE.DOWNLOAD,
		request,
	);
	return handleRoute(context, async (): Promise<Response> => {
		const params = await props.params;
		const result = await resolveDownload(
			await marketplaceDatabase(),
			marketplaceFileStorage(),
			fulfilmentSettings().downloadSecret,
			params.token,
			Date.now(),
		);
		if (!result.served) {
			const location = marketplaceNoticePath(
				marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.PURCHASES),
				noticeFor(result.rejection),
			);
			return new Response(null, {
				status: ACCOUNT_REDIRECT_STATUS,
				headers: {
					...ACCOUNT_PRIVATE_HEADERS,
					[ACCOUNT_HEADER.LOCATION]: new URL(location, request.url).toString(),
				},
			});
		}
		return new Response(result.file.body, {
			status: HTTP_STATUS.OK,
			headers: {
				...ACCOUNT_PRIVATE_HEADERS,
				[HTTP_HEADER.CONTENT_TYPE]: downloadContentType(result.kind),
				[HTTP_HEADER.CONTENT_LENGTH]: String(result.file.size),
				[ACCOUNT_HEADER.CONTENT_DISPOSITION]: `${DISPOSITION_PREFIX}${result.filename}${DISPOSITION_SUFFIX}`,
				[ACCOUNT_HEADER.CONTENT_TYPE_OPTIONS]: NOSNIFF,
			},
		});
	});
};
