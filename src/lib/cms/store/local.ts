import "server-only";
import { D } from "@mobily/ts-belt";
import type { TCmsMedia, TCmsOverride } from "../types";
import { loadLocalMedia, storeLocalMedia } from "./local-media";
import { enqueueLocal } from "./local-queue";
import {
	addLocalSession,
	removeLocalSession,
	reserveLocalAttempt,
	saveLocalRecord,
} from "./local-records";
import {
	loadLocalState,
	saveLocalState,
	type TLocalChange,
	type TLocalState,
} from "./local-state";
import type { TCmsStore } from "./types";

type TLocalReader<T> = (state: TLocalState) => Promise<T> | T;

type TLocalWriter<T> = (
	state: TLocalState,
) => Promise<TLocalChange<T>> | TLocalChange<T>;

export const createLocalCmsStore = (directory: string): TCmsStore => {
	const read = <T>(select: TLocalReader<T>): Promise<T> =>
		enqueueLocal(
			directory,
			async (): Promise<T> => select(await loadLocalState(directory)),
		);
	const write = <T>(change: TLocalWriter<T>): Promise<T> =>
		enqueueLocal(directory, async (): Promise<T> => {
			const next = await change(await loadLocalState(directory));
			await saveLocalState(directory, next.state);
			return next.result;
		});
	return {
		list: (): Promise<TCmsOverride[]> =>
			read((state): TCmsOverride[] => [...D.values(state.records)]),
		save: (record, expectedVersion): Promise<void> =>
			write(
				(state): TLocalChange<void> =>
					saveLocalRecord(state, record, expectedVersion),
			),
		reserveLogin: (ipHash, now): Promise<boolean> =>
			write(
				(state): TLocalChange<boolean> =>
					reserveLocalAttempt(state, ipHash, now),
			),
		createSession: (id, expiresAt): Promise<void> =>
			write(
				(state): TLocalChange<void> =>
					addLocalSession(state, id, expiresAt, Date.now()),
			),
		hasSession: (id, now): Promise<boolean> =>
			read((state): boolean => (D.get(state.sessions, id) ?? 0) > now),
		deleteSession: (id): Promise<void> =>
			write((state): TLocalChange<void> => removeLocalSession(state, id)),
		saveMedia: (media): Promise<void> =>
			write(
				(state): Promise<TLocalChange<void>> =>
					storeLocalMedia(directory, state, media),
			),
		getMedia: (id): Promise<TCmsMedia | null> =>
			read(
				(state): Promise<TCmsMedia | null> =>
					loadLocalMedia(directory, state, id),
			),
	};
};
