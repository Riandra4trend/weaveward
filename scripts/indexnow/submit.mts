import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { SITE_DOMAIN, SITE_URL_DEFAULT } from "../../src/content/site";
import { CONTENT_TYPE, HTTP_HEADER, HTTP_STATUS } from "../../src/shared/http";
import { INDEXNOW, indexNowKeyPath } from "../../src/shared/indexnow";
import { INDEXNOW_MESSAGE } from "./messages.mjs";

export type TIndexNowPayload = {
	host: string;
	key: string;
	keyLocation: string;
	urlList: readonly string[];
};

const POST = "POST";

export const INDEXNOW_HOST = SITE_DOMAIN;

export const keyLocation = (): string =>
	`${SITE_URL_DEFAULT}${indexNowKeyPath()}`;

export const indexNowBatches = (
	urls: readonly string[],
): readonly (readonly string[])[] => A.splitEvery(urls, INDEXNOW.BATCH_SIZE);

export const indexNowPayload = (urls: readonly string[]): TIndexNowPayload => ({
	host: INDEXNOW_HOST,
	key: INDEXNOW.KEY,
	keyLocation: keyLocation(),
	urlList: urls,
});

export const statusMeaning = (status: number): string =>
	match(status)
		.with(HTTP_STATUS.OK, (): string => INDEXNOW_MESSAGE.STATUS_200)
		.with(HTTP_STATUS.ACCEPTED, (): string => INDEXNOW_MESSAGE.STATUS_202)
		.with(HTTP_STATUS.BAD_REQUEST, (): string => INDEXNOW_MESSAGE.STATUS_400)
		.with(HTTP_STATUS.FORBIDDEN, (): string => INDEXNOW_MESSAGE.STATUS_403)
		.with(
			HTTP_STATUS.UNPROCESSABLE_ENTITY,
			(): string => INDEXNOW_MESSAGE.STATUS_422,
		)
		.with(
			HTTP_STATUS.TOO_MANY_REQUESTS,
			(): string => INDEXNOW_MESSAGE.STATUS_429,
		)
		.otherwise((): string => INDEXNOW_MESSAGE.STATUS_OTHER);

export const isAccepted = (status: number): boolean =>
	status === HTTP_STATUS.OK || status === HTTP_STATUS.ACCEPTED;

export const submitBatch = async (urls: readonly string[]): Promise<number> => {
	const response = await fetch(INDEXNOW.ENDPOINT, {
		method: POST,
		headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON_UTF8 },
		body: JSON.stringify(indexNowPayload(urls)),
	});
	return response.status;
};
