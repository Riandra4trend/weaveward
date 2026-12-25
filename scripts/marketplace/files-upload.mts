import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { A } from "@mobily/ts-belt";
import { MARKETPLACE_STORAGE_CAP } from "../../src/lib/marketplace/constants/runtime";
import type { TStoredDeliverable } from "../../src/lib/marketplace/seed/files-plan";
import { sqlLiteral } from "../../src/lib/marketplace/seed/sql";
import {
	fitsStorageCap,
	projectedStorageBytes,
	storageRecordSql,
	storageRemoveSql,
	storageUsageRowSchema,
	storageUsageSql,
} from "../../src/lib/marketplace/storage/quota";
import type { TFilesBackend } from "./files-backend.mjs";
import { FILES_MESSAGE } from "./files-messages.mjs";
import type { TPackageFile } from "./files-source.mjs";

const SHA256 = "sha256";
const HEX = "hex";
const STATEMENT_END = ";";

export const storeFile = async (
	backend: TFilesBackend,
	file: TPackageFile,
	currentKey: string | null,
	replaced: string[],
): Promise<TStoredDeliverable | null> => {
	const bytes = await readFile(file.path);
	const key = file.keyFor(createHash(SHA256).update(bytes).digest(HEX));
	if (key !== currentKey || !(await backend.objectStored(key))) {
		const usage = storageUsageRowSchema.parse(
			A.head(await backend.query(storageUsageSql(sqlLiteral(key)))),
		);
		const projected = projectedStorageBytes(usage, bytes.length);
		if (!fitsStorageCap(projected)) {
			console.log(
				FILES_MESSAGE.OVER_CAP(
					key,
					bytes.length,
					projected,
					MARKETPLACE_STORAGE_CAP.BYTES,
					MARKETPLACE_STORAGE_CAP.GIGABYTES,
				),
			);
			return null;
		}
		await backend.putObject({
			key,
			file: file.path,
			bytes,
			contentType: file.contentType,
		});
		await backend.execute(
			`${storageRecordSql(sqlLiteral(key), sqlLiteral(bytes.length), sqlLiteral(Date.now()))}${STATEMENT_END}`,
		);
		console.log(FILES_MESSAGE.UPLOADED(key, bytes.length));
	}
	if (currentKey !== null && currentKey !== key && file.ownsKey(currentKey)) {
		replaced.push(currentKey);
	}
	return { key, size: bytes.length };
};

export const removeObject = async (
	backend: TFilesBackend,
	key: string,
): Promise<void> => {
	await backend.deleteObject(key);
	await backend.execute(`${storageRemoveSql(sqlLiteral(key))}${STATEMENT_END}`);
	console.log(FILES_MESSAGE.REMOVED(key));
};
