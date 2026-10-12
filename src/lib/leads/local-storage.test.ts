import { randomUUID } from "node:crypto";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { A, S } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { saveLocalLead } from "./local-storage";
import { LEAD_STATUS, leadSchema, type TStoredLead } from "./schema";
import { hashLeadIp } from "./storage";
import { VALID_LEAD } from "./test-support";

describe("local lead storage", (): void => {
	it("persistent local storage admits at most five concurrent enquiries per rolling hour", async (): Promise<void> => {
		const directory = await mkdtemp(join(tmpdir(), "weaveward-leads-"));
		const timestamp = Date.now();
		const makeLead = (ipHash: string, createdAt = timestamp): TStoredLead => ({
			...leadSchema.parse(VALID_LEAD),
			id: randomUUID(),
			status: LEAD_STATUS.NEW,
			ipHash,
			createdAt,
		});
		const ipHash = hashLeadIp("192.0.2.1", "test-only-salt");
		try {
			const results = await Promise.all(
				A.makeWithIndex(
					12,
					(): Promise<boolean> => saveLocalLead(makeLead(ipHash), directory),
				),
			);
			expect(A.length(A.filter(results, (saved): boolean => saved))).toBe(5);
			const files = await readdir(directory);
			expect(A.length(files)).toBe(5);
			const stored: TStoredLead = JSON.parse(
				await readFile(join(directory, files[0]), "utf8"),
			);
			expect(stored.email).toBe(VALID_LEAD.email);
			expect(stored.ipHash).toBe(ipHash);
			expect(
				await saveLocalLead(makeLead(ipHash), directory),
				"stored records keep enforcing the limit on later calls",
			).toBe(false);
			expect(
				await saveLocalLead(
					makeLead(hashLeadIp("192.0.2.2", "test-only-salt")),
					directory,
				),
				"another network address has its own limit",
			).toBe(true);
			expect(
				await saveLocalLead(makeLead(ipHash, timestamp + 3_600_001), directory),
				"older submissions expire from the rolling hour",
			).toBe(true);
			expect(A.length(await readdir(directory))).toBe(7);
			expect(
				S.includes(
					await readFile(join(directory, files[0]), "utf8"),
					"192.0.2.1",
				),
			).toBe(false);
		} finally {
			await rm(directory, { recursive: true, force: true });
		}
	});
});
