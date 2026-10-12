import { handleRoute, requestContext } from "@/lib/http";
import {
	markdownNotFound,
	markdownResponse,
} from "@/lib/seo/markdown/response";
import {
	findStaticTwin,
	staticTwins,
	type TStaticTwin,
	twinSegments,
} from "@/lib/seo/markdown/static-twins";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";

type TTwinParams = {
	path: string[];
};

type TTwinSegment = {
	params: Promise<TTwinParams>;
};

export const dynamic = "force-static";

export const dynamicParams = false;

export const generateStaticParams = async (): Promise<TTwinParams[]> => [
	...A.map(
		staticTwins(),
		(twin: TStaticTwin): TTwinParams => ({ path: twinSegments(twin.path) }),
	),
];

export const GET = async (
	request: Request,
	segment: TTwinSegment,
): Promise<Response> =>
	handleRoute(
		requestContext(ROUTE.MARKDOWN, request),
		async (): Promise<Response> => {
			const twin = findStaticTwin((await segment.params).path);
			if (!twin) {
				throw markdownNotFound();
			}
			return markdownResponse(twin.build());
		},
	);
