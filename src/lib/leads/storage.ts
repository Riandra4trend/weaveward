import "server-only";
import { createHash } from "node:crypto";
import { D } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import { LEAD_FIELD, LEAD_RATE_LIMIT } from "./contract";
import type { TLeadDatabase, TLeadEnvironment } from "./environment";
import {
	ELeadRejected,
	ELeadUnavailable,
	LEAD_OUTAGE,
	LEAD_REJECTION,
} from "./errors";
import { saveLocalLead } from "./local-storage";
import { LEAD_LOG_EVENT } from "./log-event";
import { LEAD_STATUS, type TLeadInput, type TStoredLead } from "./schema";

export const LEAD_STORAGE = { D1: "d1", LOCAL: "local" } as const;

export type TLeadStorage = (typeof LEAD_STORAGE)[keyof typeof LEAD_STORAGE];

const HASH_ALGORITHM = "sha256";
const HASH_ENCODING = "hex";
const SALT_SEPARATOR = ":";
const LOCAL_DEVELOPMENT_SALT = "weaveward-local-development";
const SAVED_ROWS = 1;
const INSERT_WITHIN_RATE_LIMIT = `INSERT INTO weaveward_leads (id, created_at, ip_hash, status, payload_json)
SELECT ?, ?, ?, ?, ? WHERE
(SELECT COUNT(*) FROM weaveward_leads WHERE ip_hash = ? AND created_at > ?) < ?`;

export const hashLeadIp = (ip: string, salt: string): string =>
	createHash(HASH_ALGORITHM)
		.update(`${salt}${SALT_SEPARATOR}${ip}`)
		.digest(HASH_ENCODING);

export const leadIpSalt = (env: TLeadEnvironment): string =>
	env.LEAD_IP_SALT || LOCAL_DEVELOPMENT_SALT;

export const leadStorageOf = (env: TLeadEnvironment): TLeadStorage =>
	env.LEADS_DB ? LEAD_STORAGE.D1 : LEAD_STORAGE.LOCAL;

export const createStoredLead = (
	input: TLeadInput,
	ipHash: string,
	id: string,
	createdAt: number,
): TStoredLead => ({
	...D.deleteKeys(input, [LEAD_FIELD.WEBSITE, LEAD_FIELD.TURNSTILE_TOKEN]),
	id,
	createdAt,
	status: LEAD_STATUS.NEW,
	ipHash,
});

const saveD1Lead = async (
	lead: TStoredLead,
	database: TLeadDatabase,
): Promise<boolean> => {
	const result = await database
		.prepare(INSERT_WITHIN_RATE_LIMIT)
		.bind(
			lead.id,
			lead.createdAt,
			lead.ipHash,
			lead.status,
			JSON.stringify(lead),
			lead.ipHash,
			lead.createdAt - LEAD_RATE_LIMIT.WINDOW_MS,
			LEAD_RATE_LIMIT.MAX_PER_WINDOW,
		)
		.run();
	return result.meta.changes === SAVED_ROWS;
};

export const saveLead = (
	lead: TStoredLead,
	env: TLeadEnvironment,
): Promise<boolean> =>
	env.LEADS_DB ? saveD1Lead(lead, env.LEADS_DB) : saveLocalLead(lead);

export const storeLead = async (
	lead: TStoredLead,
	env: TLeadEnvironment,
	requestId: string,
): Promise<TStoredLead> => {
	const storage = leadStorageOf(env);
	const saved = await saveLead(lead, env).catch((error: unknown): never => {
		logger.error(LEAD_LOG_EVENT.STORAGE_FAILED, { requestId, storage, error });
		throw new ELeadUnavailable(LEAD_OUTAGE.STORAGE, error);
	});
	if (!saved) {
		logger.info(LEAD_LOG_EVENT.RATE_LIMITED, { requestId, storage });
		throw new ELeadRejected(LEAD_REJECTION.RATE_LIMITED);
	}
	return lead;
};
