import "server-only";
import { G } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { CMS_MESSAGE } from "@/messages";
import { cmsStorageError } from "../error";
import type { TCmsMediaMetadata, TCmsOverride } from "../types";

export type TLoginAttempt = {
	ipHash: string;
	time: number;
};

export type TLocalState = {
	records: Record<string, TCmsOverride>;
	sessions: Record<string, number>;
	attempts: TLoginAttempt[];
	media: Record<string, TCmsMediaMetadata>;
};

export type TLocalChange<T> = {
	state: TLocalState;
	result: T;
};

export const PRIVATE_FILE_MODE = 0o600;

export const PRIVATE_FOLDER_MODE = 0o700;

export const EXCLUSIVE_WRITE = "wx";

const STATE_FILE = "state.json";

const TEMPORARY_EXTENSION = ".tmp";

const UTF8 = "utf8";

const MISSING_FILE = "ENOENT";

export const emptyLocalState = (): TLocalState => ({
	records: {},
	sessions: {},
	attempts: [],
	media: {},
});

const isMissingFile = (error: unknown): boolean =>
	match(error)
		.with({ code: MISSING_FILE }, (): boolean => true)
		.otherwise((): boolean => false);

const isLocalState = (value: unknown): value is TLocalState =>
	G.isObject(value) &&
	Boolean(value.records) &&
	Boolean(value.sessions) &&
	G.isArray(value.attempts) &&
	Boolean(value.media);

const parseStateFile = async (filename: string): Promise<unknown> => {
	const fs = await import("node:fs/promises");
	try {
		return JSON.parse(
			await fs.readFile(/* turbopackIgnore: true */ filename, UTF8),
		);
	} catch (error) {
		if (!isMissingFile(error)) {
			throw cmsStorageError(CMS_MESSAGE.ERROR.STORAGE_UNREADABLE, error);
		}
		return emptyLocalState();
	}
};

export const loadLocalState = async (
	directory: string,
): Promise<TLocalState> => {
	const fs = await import("node:fs/promises");
	const path = await import("node:path");
	await fs.mkdir(directory, { recursive: true, mode: PRIVATE_FOLDER_MODE });
	const state = await parseStateFile(path.join(directory, STATE_FILE));
	if (!isLocalState(state)) {
		throw cmsStorageError(CMS_MESSAGE.ERROR.STORAGE_INVALID);
	}
	return state;
};

export const saveLocalState = async (
	directory: string,
	state: TLocalState,
): Promise<void> => {
	const fs = await import("node:fs/promises");
	const path = await import("node:path");
	const temporary = path.join(
		directory,
		`${crypto.randomUUID()}${TEMPORARY_EXTENSION}`,
	);
	await fs.writeFile(temporary, JSON.stringify(state), {
		flag: EXCLUSIVE_WRITE,
		mode: PRIVATE_FILE_MODE,
	});
	await fs.rename(temporary, path.join(directory, STATE_FILE));
};
