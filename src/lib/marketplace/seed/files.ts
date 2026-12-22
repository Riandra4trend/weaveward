import { O, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	ADMIN_ASSET_FOLDER,
	ADMIN_FILE_CONTENT_TYPE,
	ADMIN_FILE_EXTENSION,
} from "../admin/constants";
import { fileKeySchema, type TMarketplaceFileKey } from "../storage/key";
import { SEED_STUDY } from "./study-source";

export const DELIVERABLE_KIND = {
	DESIGN: "design",
	SOURCE: "source",
} as const;

export type TDeliverableKind =
	(typeof DELIVERABLE_KIND)[keyof typeof DELIVERABLE_KIND];

export const FILE_VERSION_LENGTH = 12;

const SHOWCASE_PACKAGE =
	/^tree\/main\/(?:sites|apps)\/([a-z0-9][a-z0-9-]*)\/?$/;
const VERSION_PATTERN = /^[0-9a-f]+$/;

export const showcaseSlugFromSource = (
	sourceUrl: string | null,
): string | null => {
	const url = sourceUrl ?? "";
	if (!S.startsWith(url, SEED_STUDY.SHOWCASE_SOURCE_PREFIX)) {
		return null;
	}
	return pipe(
		S.match(
			S.sliceToEnd(url, S.length(SEED_STUDY.SHOWCASE_SOURCE_PREFIX)),
			SHOWCASE_PACKAGE,
		),
		O.flatMap(
			(groups: readonly string[]): O.Option<string> =>
				O.fromNullable(groups[1]),
		),
		O.toNullable,
	);
};

export const deliverableExtension = (kind: TDeliverableKind): string =>
	match(kind)
		.with(DELIVERABLE_KIND.DESIGN, (): string => ADMIN_FILE_EXTENSION.FIG)
		.with(DELIVERABLE_KIND.SOURCE, (): string => ADMIN_FILE_EXTENSION.ZIP)
		.exhaustive();

export const deliverableContentType = (kind: TDeliverableKind): string =>
	match(kind)
		.with(DELIVERABLE_KIND.DESIGN, (): string => ADMIN_FILE_CONTENT_TYPE.FIG)
		.with(DELIVERABLE_KIND.SOURCE, (): string => ADMIN_FILE_CONTENT_TYPE.ZIP)
		.exhaustive();

export const fileVersion = (contentHash: string): string => {
	const version = S.slice(S.toLowerCase(contentHash), 0, FILE_VERSION_LENGTH);
	if (
		S.length(version) !== FILE_VERSION_LENGTH ||
		!VERSION_PATTERN.test(version)
	) {
		throw new RangeError(contentHash);
	}
	return version;
};

export const deliverableKey = (
	productSlug: string,
	kind: TDeliverableKind,
	contentHash: string,
): TMarketplaceFileKey =>
	fileKeySchema.parse(
		`${ADMIN_ASSET_FOLDER}/${productSlug}/${kind}-v${fileVersion(contentHash)}.${deliverableExtension(kind)}`,
	);

export const isProductDeliverableKey = (
	productSlug: string,
	key: string | null,
): boolean =>
	key !== null && S.startsWith(key, `${ADMIN_ASSET_FOLDER}/${productSlug}/`);
