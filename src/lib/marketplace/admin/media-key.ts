import { S } from "@mobily/ts-belt";
import { fileKeySchema } from "../storage/key";
import {
	ADMIN_ASSET_FOLDER,
	ADMIN_MEDIA_FOLDER,
	MARKETPLACE_MEDIA_PREFIX,
	type TAdminAssetKind,
	type TAdminImageKind,
} from "./constants";

const SUFFIX_LENGTH = 8;
const DASH = "-";
const NO_DASH = "";

const uniqueSuffix = (now: number): string =>
	`${now}${DASH}${S.slice(S.replaceAll(crypto.randomUUID(), DASH, NO_DASH), 0, SUFFIX_LENGTH)}`;

export const productImageKey = (
	slug: string,
	kind: TAdminImageKind,
	extension: string,
	now: number,
): string =>
	`${ADMIN_MEDIA_FOLDER}/${slug}/${kind}${DASH}${uniqueSuffix(now)}.${extension}`;

export const productAssetKey = (
	slug: string,
	kind: TAdminAssetKind,
	extension: string,
	now: number,
): string =>
	`${ADMIN_ASSET_FOLDER}/${slug}/${kind}${DASH}${uniqueSuffix(now)}.${extension}`;

export const isPublicMediaKey = (key: string): boolean =>
	S.startsWith(key, MARKETPLACE_MEDIA_PREFIX) &&
	fileKeySchema.safeParse(key).success;
