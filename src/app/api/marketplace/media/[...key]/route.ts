import { A } from "@mobily/ts-belt";
import { isCmsMediaMime } from "@/lib/cms/constants";
import { handleRoute, requestContext } from "@/lib/http";
import { marketplaceFileStorage, marketplaceNotFound } from "@/lib/marketplace";
import {
	ADMIN_MARKETPLACE_API_ROUTE,
	isPublicMediaKey,
} from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";

type TMediaSegment = {
	params: Promise<{ key: string[] }>;
};

const KEY_SEPARATOR = "/";
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
const NOSNIFF = "nosniff";
const CONTENT_TYPE_OPTIONS = "X-Content-Type-Options";
const CONTENT_DISPOSITION = "Content-Disposition";
const INLINE = "inline";

export const dynamic = "force-dynamic";

export const GET = async (
	request: Request,
	segment: TMediaSegment,
): Promise<Response> => {
	const context = requestContext(ADMIN_MARKETPLACE_API_ROUTE.MEDIA, request);
	return handleRoute(context, async (): Promise<Response> => {
		const key = A.join((await segment.params).key, KEY_SEPARATOR);
		const file = isPublicMediaKey(key)
			? await marketplaceFileStorage().get(key)
			: null;
		if (!file || !isCmsMediaMime(file.contentType)) {
			await file?.body.cancel();
			throw marketplaceNotFound(
				MARKETPLACE_MESSAGE.ADMIN_ERROR.MEDIA_NOT_FOUND,
			);
		}
		return new Response(file.body, {
			headers: {
				[HTTP_HEADER.CONTENT_TYPE]: file.contentType,
				[HTTP_HEADER.CONTENT_LENGTH]: String(file.size),
				[HTTP_HEADER.CACHE_CONTROL]: IMMUTABLE_CACHE,
				[CONTENT_TYPE_OPTIONS]: NOSNIFF,
				[CONTENT_DISPOSITION]: INLINE,
			},
		});
	});
};
