import { access } from "node:fs/promises";
import path from "node:path";
import { A, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_LOCAL } from "../../src/lib/marketplace/constants/runtime";
import { SEED_MESSAGE, SEED_TARGET, type TSeedTarget } from "./messages.mjs";

export const FIRST_ARGUMENT = 2;
export const EXIT_FAILURE = 1;
export const UTF8 = "utf8";
export const ROOT = process.cwd();
export const DATABASE_BINDING = "LEADS_DB";

export const targetOf = (value: string | undefined): TSeedTarget =>
	match(value)
		.with(undefined, (): TSeedTarget => SEED_TARGET.LOCAL)
		.with(
			SEED_TARGET.LOCAL,
			SEED_TARGET.D1_LOCAL,
			SEED_TARGET.D1_REMOTE,
			(target): TSeedTarget => target,
		)
		.otherwise((unknown: string): never => {
			throw new Error(SEED_MESSAGE.UNKNOWN_TARGET(unknown));
		});

export const flagValue = (
	args: readonly string[],
	flag: string,
): string | undefined =>
	O.toUndefined(
		O.flatMap(
			A.getIndexBy(args, (arg: string): boolean => arg === flag),
			(index: number): O.Option<string> => A.get(args, index + 1),
		),
	);

export const exists = (file: string): Promise<boolean> =>
	access(file).then(
		(): boolean => true,
		(): boolean => false,
	);

export const dataDirectory = (): string =>
	process.env.MARKETPLACE_DATA_DIR ||
	path.join(ROOT, MARKETPLACE_LOCAL.DATA_FOLDER);

export const errorText = (error: unknown): string =>
	error instanceof Error ? error.message : String(error);
