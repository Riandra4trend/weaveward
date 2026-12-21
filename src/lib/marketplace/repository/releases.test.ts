import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import type { TMarketplaceRelease } from "../schema/fulfilment";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { insertProduct } from "./fulfilment-fixtures";
import {
	createRelease,
	deleteRelease,
	listReleases,
	listReleasesForProducts,
} from "./releases";

const versions = (releases: readonly TMarketplaceRelease[]): string[] => [
	...A.map(releases, (release: TMarketplaceRelease): string => release.version),
];

describe("releases repository", (): void => {
	it("rejects a duplicate version for the same product", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const productId = await insertProduct(db, "fixture");
		const otherId = await insertProduct(db, "other");
		const release = await createRelease(
			db,
			{ productId, version: " 1.0.0 ", releasedAt: TEST_NOW },
			TEST_NOW,
		);
		expect(release.version).toBe("1.0.0");
		expect(release.notes).toBe("");
		await expect(
			createRelease(
				db,
				{ productId, version: "1.0.0", releasedAt: TEST_NOW },
				TEST_NOW,
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.CONFLICT });
		await createRelease(
			db,
			{ productId: otherId, version: "1.0.0", releasedAt: TEST_NOW },
			TEST_NOW,
		);
		expect(await listReleases(db, productId)).toEqual([release]);
	});

	it("lists releases newest first and filters by product and date", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const productId = await insertProduct(db, "fixture");
		const otherId = await insertProduct(db, "other");
		const older = await createRelease(
			db,
			{ productId, version: "1.0.0", releasedAt: TEST_NOW },
			TEST_NOW,
		);
		await createRelease(
			db,
			{ productId, version: "1.1.0", releasedAt: TEST_NOW + 10 },
			TEST_NOW,
		);
		await createRelease(
			db,
			{ productId: otherId, version: "2.0.0", releasedAt: TEST_NOW + 20 },
			TEST_NOW,
		);
		expect(versions(await listReleases(db, productId))).toEqual([
			"1.1.0",
			"1.0.0",
		]);
		expect(
			versions(await listReleasesForProducts(db, [productId, otherId], null)),
		).toEqual(["2.0.0", "1.1.0", "1.0.0"]);
		expect(
			versions(await listReleasesForProducts(db, [productId], TEST_NOW + 5)),
		).toEqual(["1.1.0"]);
		expect(await listReleasesForProducts(db, [], null)).toEqual([]);
		await deleteRelease(db, older.id);
		expect(versions(await listReleases(db, productId))).toEqual(["1.1.0"]);
	});
});
