import { S } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";

const EXCERPT_MAX = 140;

export const reviewExcerpt = (notes: string): string => {
	const trimmed = S.trim(notes);
	return S.length(trimmed) > EXCERPT_MAX
		? `${S.trimEnd(S.slice(trimmed, 0, EXCERPT_MAX))}${MARKETPLACE_MESSAGE.ADMIN_OVERVIEW.ELLIPSIS}`
		: trimmed;
};
