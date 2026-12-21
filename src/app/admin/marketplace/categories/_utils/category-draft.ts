import { A, D, pipe, S } from "@mobily/ts-belt";
import type {
	TCategoryInputValues,
	TCategoryUpdate,
	TMarketplaceCategory,
} from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";

const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WHOLE_NUMBER_PATTERN = /^-?\d+$/;
const RADIX = 10;

export type TCategoryDraft = {
	slug: string;
	name: string;
	description: string;
	sortOrder: string;
};

export type TCategoryField = keyof TCategoryDraft;

export const CATEGORY_FIELD = {
	SLUG: "slug",
	NAME: "name",
	DESCRIPTION: "description",
	SORT_ORDER: "sortOrder",
} as const satisfies Record<string, TCategoryField>;

export type TCategoryErrors = Partial<Record<TCategoryField, string>>;

export const EMPTY_CATEGORY_DRAFT: TCategoryDraft = {
	slug: "",
	name: "",
	description: "",
	sortOrder: "0",
};

export const draftFromCategory = (
	category: TMarketplaceCategory,
): TCategoryDraft => ({
	slug: category.slug,
	name: category.name,
	description: category.description,
	sortOrder: String(category.sortOrder),
});

export const categoryErrors = (
	draft: TCategoryDraft,
	creating: boolean,
): TCategoryErrors =>
	pipe(
		{
			slug:
				creating && !SLUG_PATTERN.test(S.trim(draft.slug))
					? C.SLUG_INVALID
					: "",
			name: S.isEmpty(S.trim(draft.name)) ? C.NAME_REQUIRED : "",
			description: "",
			sortOrder: WHOLE_NUMBER_PATTERN.test(S.trim(draft.sortOrder))
				? ""
				: C.SORT_INVALID,
		},
		D.filter(S.isNotEmpty),
	);

export const hasCategoryErrors = (errors: TCategoryErrors): boolean =>
	A.isNotEmpty(D.keys(errors));

export const categoryUpdateBody = (draft: TCategoryDraft): TCategoryUpdate => ({
	name: S.trim(draft.name),
	description: S.trim(draft.description),
	sortOrder: Number.parseInt(S.trim(draft.sortOrder), RADIX),
});

export const categoryCreateBody = (
	draft: TCategoryDraft,
): TCategoryInputValues => ({
	slug: S.trim(draft.slug),
	name: S.trim(draft.name),
	description: S.trim(draft.description),
	sortOrder: Number.parseInt(S.trim(draft.sortOrder), RADIX),
});
