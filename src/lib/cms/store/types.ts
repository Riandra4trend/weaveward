import type { TCmsMedia, TCmsOverride } from "../types";

export type TCmsBinding = string | number | ArrayBuffer | null;

export type TCmsRunResult = {
	meta: { changes?: number };
};

export type TCmsAllResult<T> = {
	results: T[];
};

export type TCmsStatement = {
	bind: (...values: TCmsBinding[]) => TCmsStatement;
	run: () => Promise<TCmsRunResult>;
	first: <T>() => Promise<T | null>;
	all: <T>() => Promise<TCmsAllResult<T>>;
};

export type TCmsDatabase = {
	prepare: (sql: string) => TCmsStatement;
};

export type TCmsStore = {
	list: () => Promise<TCmsOverride[]>;
	save: (record: TCmsOverride, expectedVersion: number) => Promise<void>;
	reserveLogin: (ipHash: string, now: number) => Promise<boolean>;
	createSession: (id: string, expiresAt: number) => Promise<void>;
	hasSession: (id: string, now: number) => Promise<boolean>;
	deleteSession: (id: string) => Promise<void>;
	saveMedia: (media: TCmsMedia) => Promise<void>;
	getMedia: (id: string) => Promise<TCmsMedia | null>;
};
