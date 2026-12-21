import { A, D, pipe, S } from "@mobily/ts-belt";
import type { TMarketplaceLicense } from "@/lib/marketplace";
import { BASIS_POINTS } from "@/lib/marketplace/constants";
import { licensedPrice } from "@/lib/marketplace/pricing";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatIdr, formatMultiplier } from "../../_utils/format";

const L = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.LICENSES;
const DECIMAL_PATTERN = /^\d+(?:\.\d+)?$/;
const WHOLE_NUMBER_PATTERN = /^-?\d+$/;
const RADIX = 10;
const EXAMPLE_BASE_PRICE_IDR = 1_000_000;

export type TLicenseDraft = {
	name: string;
	multiplier: string;
	summary: string;
	terms: string;
	sortOrder: string;
	active: boolean;
};

export type TLicenseTextField = Exclude<keyof TLicenseDraft, "active">;

export const LICENSE_FIELD = {
	NAME: "name",
	MULTIPLIER: "multiplier",
	SUMMARY: "summary",
	TERMS: "terms",
	SORT_ORDER: "sortOrder",
} as const satisfies Record<string, TLicenseTextField>;

export type TLicenseErrors = Partial<Record<TLicenseTextField, string>>;

export type TLicenseBody = Omit<TMarketplaceLicense, "tier" | "updatedAt">;

export const draftFromLicense = (
	license: TMarketplaceLicense,
): TLicenseDraft => ({
	name: license.name,
	multiplier: String(license.multiplierBp / BASIS_POINTS),
	summary: license.summary,
	terms: license.terms,
	sortOrder: String(license.sortOrder),
	active: license.active,
});

export const multiplierBasisPoints = (multiplier: string): number | null => {
	const trimmed = S.trim(multiplier);
	const basisPoints = DECIMAL_PATTERN.test(trimmed)
		? Math.round(Number.parseFloat(trimmed) * BASIS_POINTS)
		: 0;
	return basisPoints > 0 ? basisPoints : null;
};

export const multiplierExample = (basisPoints: number | null): string =>
	basisPoints === null
		? L.EXAMPLE_INVALID
		: fillTemplate(L.EXAMPLE, {
				multiplier: formatMultiplier(basisPoints),
				base: formatIdr(EXAMPLE_BASE_PRICE_IDR),
				price: formatIdr(licensedPrice(EXAMPLE_BASE_PRICE_IDR, basisPoints)),
			});

export const licenseErrors = (draft: TLicenseDraft): TLicenseErrors =>
	pipe(
		{
			name: S.isEmpty(S.trim(draft.name)) ? L.NAME_REQUIRED : "",
			multiplier:
				multiplierBasisPoints(draft.multiplier) === null
					? L.MULTIPLIER_INVALID
					: "",
			summary: "",
			terms: "",
			sortOrder: WHOLE_NUMBER_PATTERN.test(S.trim(draft.sortOrder))
				? ""
				: L.SORT_INVALID,
		},
		D.filter(S.isNotEmpty),
	);

export const hasLicenseErrors = (errors: TLicenseErrors): boolean =>
	A.isNotEmpty(D.keys(errors));

export const licenseBody = (draft: TLicenseDraft): TLicenseBody => ({
	name: S.trim(draft.name),
	multiplierBp: multiplierBasisPoints(draft.multiplier) ?? 0,
	summary: S.trim(draft.summary),
	terms: S.trim(draft.terms),
	active: draft.active,
	sortOrder: Number.parseInt(S.trim(draft.sortOrder), RADIX),
});
