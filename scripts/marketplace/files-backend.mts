import { spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { z } from "zod";
import { MARKETPLACE_LOCAL } from "../../src/lib/marketplace/constants/runtime";
import { openMigratedSqlite } from "../../src/lib/marketplace/database/local";
import { createLocalFileStorage } from "../../src/lib/marketplace/storage/local";
import { DATABASE_BINDING, dataDirectory, ROOT, UTF8 } from "./cli.mjs";
import { FILES_MESSAGE } from "./files-messages.mjs";
import { SEED_TARGET, type TSeedTarget } from "./messages.mjs";

export type TObjectUpload = {
	key: string;
	file: string;
	bytes: Uint8Array;
	contentType: string;
};

export type TFilesBackend = {
	query: (sql: string) => Promise<readonly unknown[]>;
	execute: (sql: string) => Promise<void>;
	objectStored: (key: string) => Promise<boolean>;
	putObject: (upload: TObjectUpload) => Promise<void>;
	deleteObject: (key: string) => Promise<void>;
	close: () => void;
};

const BUCKET = "weaveward-marketplace-files";
const FILES_SQL_FILE = "marketplace-files.sql";
const WRANGLER_BIN = path.join(
	ROOT,
	"node_modules",
	"wrangler",
	"bin",
	"wrangler.js",
);
const STDOUT_LIMIT = 256 * 1024 * 1024;

const d1ResultSchema = z.array(
	z.object({ results: z.array(z.unknown()).catch([]) }),
);

type TD1Result = z.infer<typeof d1ResultSchema>[number];

export const openLocalBackend = async (): Promise<TFilesBackend> => {
	const database = await openMigratedSqlite(dataDirectory(), ROOT, Date.now());
	const storage = createLocalFileStorage(
		process.env.MARKETPLACE_FILES_DIR ||
			path.join(
				ROOT,
				MARKETPLACE_LOCAL.DATA_FOLDER,
				MARKETPLACE_LOCAL.FILES_FOLDER,
			),
	);
	return {
		query: (sql: string): Promise<readonly unknown[]> =>
			Promise.resolve(database.prepare(sql).all()),
		execute: (sql: string): Promise<void> =>
			Promise.resolve(database.exec(sql)),
		objectStored: async (key: string): Promise<boolean> =>
			(await storage.head(key)) !== null,
		putObject: async (upload: TObjectUpload): Promise<void> => {
			await storage.put(upload);
		},
		deleteObject: (key: string): Promise<void> => storage.delete(key),
		close: (): void => database.close(),
	};
};

const wrangler = (args: readonly string[], capture: boolean): string => {
	const result = spawnSync(process.execPath, [WRANGLER_BIN, ...args], {
		cwd: ROOT,
		encoding: UTF8,
		maxBuffer: STDOUT_LIMIT,
		stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit",
	});
	if (result.status !== 0) {
		throw new Error(
			FILES_MESSAGE.WRANGLER_FAILED(
				A.join(A.take(args, 3), " "),
				result.status,
			),
		);
	}
	return result.stdout ?? "";
};

export const openWranglerBackend = (remote: boolean): TFilesBackend => {
	const location = remote ? "--remote" : "--local";
	const d1 = ["d1", "execute", DATABASE_BINDING, location];
	return {
		query: (sql: string): Promise<readonly unknown[]> =>
			Promise.resolve(
				A.flat(
					A.map(
						d1ResultSchema.parse(
							JSON.parse(wrangler([...d1, "--json", "--command", sql], true)),
						),
						(entry: TD1Result): readonly unknown[] => entry.results,
					),
				),
			),
		execute: async (sql: string): Promise<void> => {
			const directory = dataDirectory();
			await mkdir(directory, { recursive: true });
			const file = path.join(directory, FILES_SQL_FILE);
			await writeFile(file, sql, UTF8);
			wrangler([...d1, "--file", file], false);
		},
		objectStored: (): Promise<boolean> => Promise.resolve(true),
		putObject: (upload: TObjectUpload): Promise<void> => {
			wrangler(
				[
					"r2",
					"object",
					"put",
					`${BUCKET}/${upload.key}`,
					"--file",
					upload.file,
					"--content-type",
					upload.contentType,
					location,
				],
				false,
			);
			return Promise.resolve();
		},
		deleteObject: (key: string): Promise<void> => {
			wrangler(["r2", "object", "delete", `${BUCKET}/${key}`, location], false);
			return Promise.resolve();
		},
		close: (): void => undefined,
	};
};

export const openBackend = (target: TSeedTarget): Promise<TFilesBackend> =>
	match(target)
		.with(SEED_TARGET.LOCAL, (): Promise<TFilesBackend> => openLocalBackend())
		.with(
			SEED_TARGET.D1_LOCAL,
			async (): Promise<TFilesBackend> => openWranglerBackend(false),
		)
		.with(
			SEED_TARGET.D1_REMOTE,
			async (): Promise<TFilesBackend> => openWranglerBackend(true),
		)
		.exhaustive();
