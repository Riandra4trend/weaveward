import { SEED_TARGET } from "./messages.mjs";

export const FILES_FLAG = {
	TARGET: "--target",
	TEMPLATES_REPO: "--templates-repo",
	PUBLISH: "--publish",
	HELP: "--help",
} as const;

export const FILES_PUBLISHED = {
	YES: "yes",
	NOW: "published now",
	WOULD: "would publish",
	BLOCKED: "blocked",
	NO: "no",
} as const;

export type TFilesPublished =
	(typeof FILES_PUBLISHED)[keyof typeof FILES_PUBLISHED];

const BYTES_PER_MEGABYTE = 1024 * 1024;
const NO_FILE = "-";
const COLUMN = { SLUG: 40, FILE: 22 } as const;

const fileCell = (size: number | null, status: string): string =>
	`${size === null ? NO_FILE : `${(size / BYTES_PER_MEGABYTE).toFixed(1)} MB`} ${status}`;

export const FILES_MESSAGE = {
	USAGE: `Usage: npm run marketplace:files -- [${FILES_FLAG.TARGET} ${SEED_TARGET.LOCAL}|${SEED_TARGET.D1_LOCAL}|${SEED_TARGET.D1_REMOTE}] [${FILES_FLAG.TEMPLATES_REPO} <path>] [${FILES_FLAG.PUBLISH}]`,
	TEMPLATES_REPO: (path: string): string => `Templates repository: ${path}`,
	SEEDING: (count: number): string =>
		`${count} templates are not in the database yet; running the seed first.`,
	UPLOADED: (key: string, size: number): string =>
		`Uploaded ${key} (${size} bytes)`,
	OVER_CAP: (
		key: string,
		size: number,
		projectedBytes: number,
		capBytes: number,
		capGigabytes: number,
	): string =>
		`Skipped ${key} (${size} bytes): stored files would total ${projectedBytes} bytes, over the ${capGigabytes} GB storage cap (${capBytes} bytes). Remove unused files, then re-run.`,
	REMOVED: (key: string): string => `Removed replaced object ${key}`,
	UPDATED: (count: number): string => `Updated ${count} products.`,
	PUBLISH_HINT: (count: number): string =>
		`${count} products would publish; re-run with ${FILES_FLAG.PUBLISH} to publish them.`,
	WRANGLER_FAILED: (command: string, code: number | null): string =>
		`wrangler ${command} failed with exit code ${code}`,
	ROW: (
		slug: string,
		design: string,
		source: string,
		published: string,
	): string =>
		`${slug.padEnd(COLUMN.SLUG)} ${design.padEnd(COLUMN.FILE)} ${source.padEnd(COLUMN.FILE)} ${published}`,
	FILE_CELL: fileCell,
	HEADING: {
		SLUG: "product",
		DESIGN: "design",
		SOURCE: "source",
		PUBLISHED: "published",
	},
	FAILED: (reason: string): string => `Files failed: ${reason}`,
} as const;
