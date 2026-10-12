import { ARTICLE_MESSAGE } from "@/messages";
import { S } from "@mobily/ts-belt";

const HYPHEN = "-";

const SPACE = " ";

export const resultLabel = (count: number, search: string): string => {
	const noun =
		count === 1 ? ARTICLE_MESSAGE.RESULT_ONE : ARTICLE_MESSAGE.RESULT_MANY;
	return S.isEmpty(search)
		? `${count} ${noun}`
		: `${count} ${noun} ${ARTICLE_MESSAGE.RESULT_FOUND}`;
};

export const removeTagLabel = (tag: string): string =>
	`${ARTICLE_MESSAGE.REMOVE_TAG_PREFIX} ${tag} ${ARTICLE_MESSAGE.REMOVE_TAG_SUFFIX}`;

export const serviceLabel = (service: string): string =>
	S.replaceAll(service, HYPHEN, SPACE);

export const pageLabel = (page: number): string =>
	`${ARTICLE_MESSAGE.PAGE} ${page}`;
