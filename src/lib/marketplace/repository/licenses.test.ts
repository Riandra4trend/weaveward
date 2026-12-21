import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { LICENSE_TIER } from "../constants";
import type { TMarketplaceLicense } from "../schema/commerce";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import {
	getLicense,
	listActiveLicenses,
	listLicenses,
	requireActiveLicense,
	updateLicense,
} from "./licenses";

describe("licenses repository", (): void => {
	it("lists the four seeded licenses in order", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const licenses = await listLicenses(db);
		expect(
			A.map(
				licenses,
				(license: TMarketplaceLicense): number => license.multiplierBp,
			),
		).toEqual([10000, 15000, 30000, 50000]);
		expect(
			A.map(licenses, (license: TMarketplaceLicense): string => license.tier),
		).toEqual([
			LICENSE_TIER.PERSONAL,
			LICENSE_TIER.COMMERCIAL,
			LICENSE_TIER.EXTENDED,
			LICENSE_TIER.AGENCY,
		]);
	});

	it("updates a license and hides it from active lists", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const current = await getLicense(db, LICENSE_TIER.AGENCY);
		expect(current).not.toBeNull();
		const updated = await updateLicense(
			db,
			{
				tier: LICENSE_TIER.AGENCY,
				name: "Agency plus",
				multiplierBp: 60000,
				summary: current?.summary ?? "",
				terms: current?.terms ?? "",
				active: false,
				sortOrder: 9,
			},
			TEST_NOW,
		);
		expect(updated).toMatchObject({
			name: "Agency plus",
			multiplierBp: 60000,
			active: false,
			updatedAt: TEST_NOW,
		});
		expect(await listActiveLicenses(db)).toHaveLength(3);
		await expect(requireActiveLicense(db, LICENSE_TIER.AGENCY)).rejects.toThrow(
			MARKETPLACE_MESSAGE.ERROR.LICENSE_INACTIVE,
		);
	});

	it("returns an active license", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const license = await requireActiveLicense(db, LICENSE_TIER.PERSONAL);
		expect(license.multiplierBp).toBe(10000);
	});
});
