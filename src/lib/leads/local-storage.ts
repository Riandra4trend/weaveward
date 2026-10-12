import "server-only";
import { A, G, O, S } from "@mobily/ts-belt";
import { LEAD_RATE_LIMIT } from "./contract";
import { ELeadStorageCorrupt } from "./errors";
import type { TStoredLead } from "./schema";

type TLeadReader = (fileName: string) => Promise<TStoredLead>;

const DATA_DIRECTORY = ".data";
const LEADS_DIRECTORY = "leads";
const JSON_EXTENSION = ".json";
const TEMPORARY_EXTENSION = ".tmp";
const UTF8 = "utf8";
const EXCLUSIVE_WRITE = "wx";
const PRIVATE_DIRECTORY_MODE = 0o700;
const PRIVATE_FILE_MODE = 0o600;

let localQueue: Promise<unknown> = Promise.resolve();

const parseStoredLead = (text: string, fileName: string): TStoredLead => {
	const lead = O.fromExecution((): TStoredLead => JSON.parse(text));
	if (G.isNullable(lead)) {
		throw new ELeadStorageCorrupt(fileName);
	}
	return lead;
};

const isRecentFromSameNetwork = (
	existing: TStoredLead,
	lead: TStoredLead,
): boolean =>
	existing.ipHash === lead.ipHash &&
	existing.createdAt > lead.createdAt - LEAD_RATE_LIMIT.WINDOW_MS;

const countRecentLeads = (
	fileNames: readonly string[],
	lead: TStoredLead,
	read: TLeadReader,
): Promise<number> =>
	A.reduce(
		fileNames,
		Promise.resolve(0),
		async (pending: Promise<number>, fileName: string): Promise<number> => {
			const recent = await pending;
			if (recent >= LEAD_RATE_LIMIT.MAX_PER_WINDOW) {
				return recent;
			}
			return isRecentFromSameNetwork(await read(fileName), lead)
				? recent + 1
				: recent;
		},
	);

const writeLocalLead = async (
	lead: TStoredLead,
	directory?: string,
): Promise<boolean> => {
	const fs = await import("node:fs/promises");
	const path = await import("node:path");
	const storage =
		directory ||
		process.env.LEADS_DATA_DIR ||
		path.join(process.cwd(), DATA_DIRECTORY, LEADS_DIRECTORY);
	await fs.mkdir(storage, { recursive: true, mode: PRIVATE_DIRECTORY_MODE });
	const fileNames = A.filter(
		await fs.readdir(/* turbopackIgnore: true */ storage),
		(fileName: string): boolean => S.endsWith(fileName, JSON_EXTENSION),
	);
	const read = async (fileName: string): Promise<TStoredLead> =>
		parseStoredLead(
			await fs.readFile(
				/* turbopackIgnore: true */ path.join(
					/* turbopackIgnore: true */ storage,
					fileName,
				),
				UTF8,
			),
			fileName,
		);
	const recent = await countRecentLeads(fileNames, lead, read);
	if (recent >= LEAD_RATE_LIMIT.MAX_PER_WINDOW) {
		return false;
	}
	const temporary = path.join(storage, `${lead.id}${TEMPORARY_EXTENSION}`);
	await fs.writeFile(temporary, JSON.stringify(lead), {
		flag: EXCLUSIVE_WRITE,
		mode: PRIVATE_FILE_MODE,
	});
	await fs.rename(temporary, path.join(storage, `${lead.id}${JSON_EXTENSION}`));
	return true;
};

export const saveLocalLead = (
	lead: TStoredLead,
	directory?: string,
): Promise<boolean> => {
	const operation = localQueue.then(
		(): Promise<boolean> => writeLocalLead(lead, directory),
	);
	localQueue = operation.catch((): undefined => undefined);
	return operation;
};
