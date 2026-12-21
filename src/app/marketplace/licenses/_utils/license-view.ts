import { OPTION_LABEL } from "@/components/marketplace/option-labels";
import { formatIdr } from "@/components/marketplace/format-idr";
import {
	DEFAULT_PRICES_IDR,
	PRICE_PROFILE,
} from "@/lib/marketplace/constants/pricing";
import {
	BASIS_POINTS,
	LICENSE_TIER,
	PURCHASE_OPTION,
	type TLicenseTier,
	type TPurchaseOption,
} from "@/lib/marketplace/constants/product";
import { licensedPrice } from "@/lib/marketplace/pricing";
import type { TStorefrontLicense } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { A, O, type Option, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

const FACTOR_FORMAT_OPTIONS = {
	LOCALE: "en-US",
	MAX_FRACTION_DIGITS: 2,
} as const;

const FACTOR_FORMAT = new Intl.NumberFormat(FACTOR_FORMAT_OPTIONS.LOCALE, {
	maximumFractionDigits: FACTOR_FORMAT_OPTIONS.MAX_FRACTION_DIGITS,
});

const BLANK_LINE = /\r?\n[^\S\r\n]*\r?\n\s*/;
const ANCHOR_PREFIX = "license-";
const NO_TEXT = "";

export type TLicenseExample = {
	option: TPurchaseOption;
	label: string;
	baseIdr: number;
};

export type TLicenseView = {
	tier: TLicenseTier;
	name: string;
	anchor: string;
	multiplier: string;
	multiplierShort: string;
	summary: string;
	paragraphs: readonly string[];
	useCase: string;
	examples: readonly string[];
};

const exampleFor = (option: TPurchaseOption): TLicenseExample => ({
	option,
	label: OPTION_LABEL[option],
	baseIdr: DEFAULT_PRICES_IDR[PRICE_PROFILE.WEBSITE][option],
});

const DESIGN_EXAMPLE = exampleFor(PURCHASE_OPTION.DESIGN);
const BUNDLE_EXAMPLE = exampleFor(PURCHASE_OPTION.BUNDLE);

export const LICENSE_EXAMPLES: readonly TLicenseExample[] = [
	DESIGN_EXAMPLE,
	BUNDLE_EXAMPLE,
];

export const multiplierFactor = (multiplierBp: number): string =>
	FACTOR_FORMAT.format(multiplierBp / BASIS_POINTS);

export const termsParagraphs = (terms: string): readonly string[] =>
	pipe(
		S.splitByRe(S.trim(terms), BLANK_LINE),
		A.map((part: Option<string>): string =>
			S.trim(O.getWithDefault(part, NO_TEXT)),
		),
		A.reject(S.isEmpty),
	);

export const licenseAnchor = (tier: TLicenseTier): string =>
	`${ANCHOR_PREFIX}${tier}`;

export const tierUseCase = (tier: TLicenseTier): string =>
	match(tier)
		.with(LICENSE_TIER.PERSONAL, (): string => LICENSES.GUIDANCE_PERSONAL)
		.with(LICENSE_TIER.COMMERCIAL, (): string => LICENSES.GUIDANCE_COMMERCIAL)
		.with(LICENSE_TIER.EXTENDED, (): string => LICENSES.GUIDANCE_EXTENDED)
		.with(LICENSE_TIER.AGENCY, (): string => LICENSES.GUIDANCE_AGENCY)
		.exhaustive();

export const licenseView = (license: TStorefrontLicense): TLicenseView => {
	const factor = multiplierFactor(license.multiplierBp);
	return {
		tier: license.tier,
		name: license.name,
		anchor: licenseAnchor(license.tier),
		multiplier: LICENSES.MULTIPLIER(factor),
		multiplierShort: LICENSES.MULTIPLIER_SHORT(factor),
		summary: license.summary,
		paragraphs: termsParagraphs(license.terms),
		useCase: tierUseCase(license.tier),
		examples: A.map(LICENSE_EXAMPLES, (example: TLicenseExample): string =>
			formatIdr(licensedPrice(example.baseIdr, license.multiplierBp)),
		),
	};
};

export const licenseViews = (
	licenses: readonly TStorefrontLicense[],
): readonly TLicenseView[] => A.map(licenses, licenseView);

export const exampleNote = (): string =>
	LICENSES.COMPARE_EXAMPLE_NOTE(
		formatIdr(DESIGN_EXAMPLE.baseIdr),
		formatIdr(BUNDLE_EXAMPLE.baseIdr),
	);
