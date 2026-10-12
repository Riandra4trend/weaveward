import "server-only";
import { A, D } from "@mobily/ts-belt";
import { CMS_MESSAGE } from "@/messages";
import { CMS_LOGIN_LIMIT } from "../constants";
import { cmsConflict } from "../error";
import type { TCmsOverride } from "../types";
import type { TLocalChange, TLocalState } from "./local-state";

const toChange = <T>(state: TLocalState, result: T): TLocalChange<T> => ({
	state,
	result,
});

export const saveLocalRecord = (
	state: TLocalState,
	record: TCmsOverride,
	expectedVersion: number,
): TLocalChange<void> => {
	const current = D.get(state.records, record.id);
	if ((current?.version ?? 0) !== expectedVersion || current?.deleted) {
		throw cmsConflict(CMS_MESSAGE.ERROR.SAVE_CONFLICT);
	}
	const slugTaken = A.some(
		D.values(state.records),
		(other: TCmsOverride): boolean =>
			!other.deleted && other.id !== record.id && other.slug === record.slug,
	);
	if (!record.deleted && slugTaken) {
		throw cmsConflict(CMS_MESSAGE.ERROR.SLUG_IN_USE);
	}
	return toChange(
		{ ...state, records: D.set(state.records, record.id, record) },
		undefined,
	);
};

export const reserveLocalAttempt = (
	state: TLocalState,
	ipHash: string,
	now: number,
): TLocalChange<boolean> => {
	const recent = A.filter(
		state.attempts,
		(attempt): boolean => attempt.time > now - CMS_LOGIN_LIMIT.WINDOW_MS,
	);
	const fromClient = A.filter(
		recent,
		(attempt): boolean => attempt.ipHash === ipHash,
	);
	const limited =
		recent.length >= CMS_LOGIN_LIMIT.TOTAL ||
		fromClient.length >= CMS_LOGIN_LIMIT.PER_CLIENT;
	return limited
		? toChange({ ...state, attempts: [...recent] }, false)
		: toChange(
				{ ...state, attempts: [...recent, { ipHash, time: now }] },
				true,
			);
};

export const addLocalSession = (
	state: TLocalState,
	id: string,
	expiresAt: number,
	now: number,
): TLocalChange<void> => {
	const active = A.filter(
		D.toPairs(state.sessions),
		(entry): boolean => entry[1] > now,
	);
	return toChange(
		{ ...state, sessions: D.set(D.fromPairs(active), id, expiresAt) },
		undefined,
	);
};

export const removeLocalSession = (
	state: TLocalState,
	id: string,
): TLocalChange<void> => {
	const remaining = A.filter(
		D.toPairs(state.sessions),
		(entry): boolean => entry[0] !== id,
	);
	return toChange({ ...state, sessions: D.fromPairs(remaining) }, undefined);
};
