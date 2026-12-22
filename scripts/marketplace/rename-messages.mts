import { SEED_TARGET } from "./messages.mjs";

export const RENAME_FLAG = {
	TARGET: "--target",
	HELP: "--help",
} as const;

export const RENAME_MESSAGE = {
	USAGE: `Usage: npm run marketplace:rename -- [${RENAME_FLAG.TARGET} ${SEED_TARGET.LOCAL}|${SEED_TARGET.D1_LOCAL}|${SEED_TARGET.D1_REMOTE}]`,
	MISSING_NAME: (slug: string): string =>
		`No seed product named ${slug}; regenerate content and check templates.json before renaming.`,
	PLAN: (count: number): string => `Planned ${count} product renames.`,
	BEFORE: (pending: number, renamed: number): string =>
		`Before: ${pending} products still use an old slug, ${renamed} already use the new one.`,
	AFTER: (pending: number, renamed: number): string =>
		`After: ${pending} products still use an old slug, ${renamed} use the new one.`,
	FAILED: (reason: string): string => `Rename failed: ${reason}`,
} as const;
