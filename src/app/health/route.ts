import { jsonResponse } from "@/lib/http";
import { HEALTH_STATUS, type THealth } from "@/shared/health";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { APP_VERSION } from "@/shared/version";

const NOINDEX = "noindex, nofollow";

export const dynamic = "force-dynamic";

export const GET = (): Response =>
	jsonResponse(
		{ status: HEALTH_STATUS.OK, version: APP_VERSION } satisfies THealth,
		HTTP_STATUS.OK,
		{
			[HTTP_HEADER.ROBOTS_TAG]: NOINDEX,
		},
	);
