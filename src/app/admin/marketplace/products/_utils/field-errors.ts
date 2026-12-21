import { A, D, pipe, S } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate } from "../../_utils/format";
import { PRODUCT_FIELD as F } from "../_constants/product-field";

export type TFieldErrors = Record<string, string>;

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;
const PATH_SEPARATOR = ".";

const FIELD_LABEL: Readonly<Record<string, string>> = {
	[F.SLUG]: M.FIELD_SLUG,
	[F.NAME]: M.FIELD_NAME,
	[F.TAGLINE]: M.FIELD_TAGLINE,
	[F.DESCRIPTION]: M.FIELD_DESCRIPTION,
	[F.CATEGORY_SLUG]: M.FIELD_CATEGORY,
	[F.SOURCE]: M.FIELD_SOURCE,
	[F.STUDY_SLUG]: M.FIELD_STUDY_SLUG,
	[F.STATUS]: M.FIELD_STATUS,
	[F.FEATURED]: M.FIELD_FEATURED,
	[F.SORT_ORDER]: M.FIELD_SORT_ORDER,
	[F.THUMBNAIL]: M.FIELD_THUMBNAIL,
	[F.PREVIEW]: M.FIELD_PREVIEW,
	[F.GALLERY]: M.FIELD_GALLERY,
	[F.LIVE_DEMO_URL]: M.FIELD_LIVE_DEMO_URL,
	[F.FIGMA_URL]: M.FIELD_FIGMA_URL,
	[F.FIGMA_STATUS]: M.FIELD_FIGMA_STATUS,
	[F.SOURCE_STATUS]: M.FIELD_SOURCE_STATUS,
	[F.REPO_URL]: M.FIELD_REPO_URL,
	[F.STACK]: M.FIELD_STACK,
	[F.TAGS]: M.FIELD_TAGS,
	[F.PALETTE]: M.FIELD_PALETTE,
	[F.REVIEW_NOTES]: M.FIELD_REVIEW_NOTES,
	[F.PRICES]: M.FIELD_PRICES,
};

export const fieldError = (
	fields: TFieldErrors,
	...segments: readonly (string | number)[]
): string | null => {
	const path = A.join(A.map(segments, String), PATH_SEPARATOR);
	return (
		D.get(fields, path) ??
		pipe(
			D.toPairs(fields),
			A.find(([key]): boolean => S.startsWith(key, `${path}${PATH_SEPARATOR}`)),
			(found): string | null => (found ? found[1] : null),
		)
	);
};

export const fieldSummary = (fields: TFieldErrors): readonly string[] =>
	A.map(D.toPairs(fields), ([path, message]): string => {
		const root = A.head(S.split(path, PATH_SEPARATOR)) ?? path;
		return fillTemplate(M.FIELD_ERROR_ITEM, {
			field: D.get(FIELD_LABEL, root) ?? path,
			message,
		});
	});
