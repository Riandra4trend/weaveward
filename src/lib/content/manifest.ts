import "server-only";

import manifest from "@/content/generated.json";
import { ROUTE } from "@/shared/routes";
import { S } from "@mobily/ts-belt";
import {
	ASSET_PATH,
	EDITORIAL_COVER,
	MARKDOWN_FILE_EXTENSION,
	type TContentFolder,
} from "./constants";
import { categorySlug, text } from "./fields";

export type TContentDocument = {
	filename: string;
	data: Record<string, unknown>;
	content: string;
};

const LOCAL_ASSETS = new Set<string>(manifest.assets);

export const contentDocuments = (
	folder: TContentFolder,
): readonly TContentDocument[] => manifest[folder];

export const documentSlug = (document: TContentDocument): string =>
	text(
		document.data.slug,
		S.replaceByRe(document.filename, MARKDOWN_FILE_EXTENSION, ""),
	);

export const existingAsset = (value: unknown): string | undefined => {
	const source = text(value);
	if (
		!S.startsWith(source, ASSET_PATH.ROOT) ||
		S.startsWith(source, ASSET_PATH.PROTOCOL_RELATIVE) ||
		S.includes(source, ASSET_PATH.PARENT_SEGMENT)
	) {
		return undefined;
	}
	return LOCAL_ASSETS.has(source) ? source : undefined;
};

export const editorialCover = (category: string): string | undefined =>
	existingAsset(
		`${EDITORIAL_COVER.FOLDER}${categorySlug(category)}${EDITORIAL_COVER.EXTENSION}`,
	) || existingAsset(ROUTE.BRAND_SOCIAL);
