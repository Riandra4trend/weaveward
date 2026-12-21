export const SEED_TARGET = {
	LOCAL: "local",
	D1_LOCAL: "d1-local",
	D1_REMOTE: "d1-remote",
} as const;

export type TSeedTarget = (typeof SEED_TARGET)[keyof typeof SEED_TARGET];

export const SEED_FLAG = {
	TARGET: "--target",
	RESET: "--reset",
	HELP: "--help",
} as const;

export const SEED_MESSAGE = {
	USAGE: `Usage: npm run marketplace:seed -- [${SEED_FLAG.TARGET} ${SEED_TARGET.LOCAL}|${SEED_TARGET.D1_LOCAL}|${SEED_TARGET.D1_REMOTE}] [${SEED_FLAG.RESET}]`,
	UNKNOWN_TARGET: (value: string): string => `Unknown target: ${value}`,
	NO_TEMPLATES: (path: string): string =>
		`No templates manifest at ${path}; seeding case studies only.`,
	TEMPLATES: (count: number): string =>
		`Templates manifest: ${count} templates.`,
	PLAN: (count: number, reset: boolean): string =>
		`Planned ${count} products${reset ? " (reset: prices and statuses are overwritten)" : " (existing prices and statuses are kept)"}.`,
	SQL_WRITTEN: (path: string): string => `Seed SQL written to ${path}`,
	LOCAL_DATABASE: (path: string): string => `Local database: ${path}`,
	COUNT: (source: string, status: string, count: number): string =>
		`  ${source.padEnd(10)} ${status.padEnd(10)} ${count}`,
	COUNT_HEADING: "Products by source and status:",
	TOTAL: (count: number): string => `  total ${count}`,
	WRANGLER_FAILED: (code: number | null): string =>
		`wrangler d1 execute failed with exit code ${code}`,
	FAILED: (reason: string): string => `Seed failed: ${reason}`,
} as const;
