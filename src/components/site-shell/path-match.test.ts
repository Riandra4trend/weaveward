import { ROUTE } from "@/shared/routes";
import { describe, expect, it } from "vitest";
import { isWithinPath } from "./path-match";

const ADMIN_LOOKALIKE = `${ROUTE.ADMIN}istrator`;

describe("isWithinPath", (): void => {
	it("matches the base route and the routes below it", (): void => {
		expect(isWithinPath(ROUTE.ADMIN, ROUTE.ADMIN)).toBe(true);
		expect(isWithinPath(ROUTE.ADMIN_LOGIN, ROUTE.ADMIN)).toBe(true);
	});

	it("does not match routes that only share a prefix", (): void => {
		expect(isWithinPath(ADMIN_LOOKALIKE, ROUTE.ADMIN)).toBe(false);
		expect(isWithinPath(ROUTE.HOME, ROUTE.ADMIN)).toBe(false);
	});

	it("treats the home route as its own page only", (): void => {
		expect(isWithinPath(ROUTE.HOME, ROUTE.HOME)).toBe(true);
		expect(isWithinPath(ROUTE.SERVICES, ROUTE.HOME)).toBe(false);
	});
});
