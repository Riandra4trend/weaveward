import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TLicenseTier } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceInvalid, marketplaceNotFound } from "../errors";
import {
	licenseUpdateSchema,
	type TLicenseUpdate,
	type TMarketplaceLicense,
} from "../schema/commerce";
import { changedRows, fromFlag, toFlag } from "./shared";

type TLicenseRow = {
	tier: TLicenseTier;
	name: string;
	multiplier_bp: number;
	summary: string;
	terms: string;
	active: number;
	sort_order: number;
	updated_at: number;
};

const SQL = {
	ALL: "SELECT * FROM mp_licenses ORDER BY sort_order, tier",
	ACTIVE:
		"SELECT * FROM mp_licenses WHERE active = 1 ORDER BY sort_order, tier",
	BY_TIER: "SELECT * FROM mp_licenses WHERE tier = ?",
	UPDATE:
		"UPDATE mp_licenses SET name = ?, multiplier_bp = ?, summary = ?, terms = ?, active = ?, sort_order = ?, updated_at = ? WHERE tier = ?",
} as const;

const toLicense = (row: TLicenseRow): TMarketplaceLicense => ({
	tier: row.tier,
	name: row.name,
	multiplierBp: row.multiplier_bp,
	summary: row.summary,
	terms: row.terms,
	active: fromFlag(row.active),
	sortOrder: row.sort_order,
	updatedAt: row.updated_at,
});

const listBy = async (
	db: TMarketplaceDatabase,
	sql: string,
): Promise<TMarketplaceLicense[]> => {
	const rows = await db.prepare(sql).all<TLicenseRow>();
	return [...A.map(rows.results, toLicense)];
};

export const listLicenses = (
	db: TMarketplaceDatabase,
): Promise<TMarketplaceLicense[]> => listBy(db, SQL.ALL);

export const listActiveLicenses = (
	db: TMarketplaceDatabase,
): Promise<TMarketplaceLicense[]> => listBy(db, SQL.ACTIVE);

export const getLicense = async (
	db: TMarketplaceDatabase,
	tier: TLicenseTier,
): Promise<TMarketplaceLicense | null> => {
	const row = await db.prepare(SQL.BY_TIER).bind(tier).first<TLicenseRow>();
	return row ? toLicense(row) : null;
};

export const requireActiveLicense = async (
	db: TMarketplaceDatabase,
	tier: TLicenseTier,
): Promise<TMarketplaceLicense> => {
	const license = await getLicense(db, tier);
	if (!license) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.LICENSE_NOT_FOUND);
	}
	if (!license.active) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.ERROR.LICENSE_INACTIVE);
	}
	return license;
};

export const updateLicense = async (
	db: TMarketplaceDatabase,
	values: TLicenseUpdate,
	now: number,
): Promise<TMarketplaceLicense> => {
	const input = licenseUpdateSchema.parse(values);
	const result = await db
		.prepare(SQL.UPDATE)
		.bind(
			input.name,
			input.multiplierBp,
			input.summary,
			input.terms,
			toFlag(input.active),
			input.sortOrder,
			now,
			input.tier,
		)
		.run();
	const license = await getLicense(db, input.tier);
	if (changedRows(result) === 0 || !license) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.LICENSE_NOT_FOUND);
	}
	return license;
};
