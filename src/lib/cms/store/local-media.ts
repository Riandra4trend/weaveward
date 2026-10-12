import "server-only";
import { D } from "@mobily/ts-belt";
import type { TCmsMedia } from "../types";
import {
	EXCLUSIVE_WRITE,
	PRIVATE_FILE_MODE,
	PRIVATE_FOLDER_MODE,
	type TLocalChange,
	type TLocalState,
} from "./local-state";

const MEDIA_FOLDER = "media";

export const storeLocalMedia = async (
	directory: string,
	state: TLocalState,
	media: TCmsMedia,
): Promise<TLocalChange<void>> => {
	const fs = await import("node:fs/promises");
	const path = await import("node:path");
	const folder = path.join(directory, MEDIA_FOLDER);
	await fs.mkdir(folder, { recursive: true, mode: PRIVATE_FOLDER_MODE });
	await fs.writeFile(path.join(folder, media.id), media.bytes, {
		flag: EXCLUSIVE_WRITE,
		mode: PRIVATE_FILE_MODE,
	});
	const metadata = {
		id: media.id,
		mimeType: media.mimeType,
		createdAt: media.createdAt,
	};
	return {
		state: { ...state, media: D.set(state.media, media.id, metadata) },
		result: undefined,
	};
};

export const loadLocalMedia = async (
	directory: string,
	state: TLocalState,
	id: string,
): Promise<TCmsMedia | null> => {
	const metadata = D.get(state.media, id);
	if (!metadata) {
		return null;
	}
	const fs = await import("node:fs/promises");
	const path = await import("node:path");
	const bytes = await fs.readFile(
		/* turbopackIgnore: true */ path.join(
			/* turbopackIgnore: true */ directory,
			MEDIA_FOLDER,
			id,
		),
	);
	return { ...metadata, bytes: new Uint8Array(bytes) };
};
