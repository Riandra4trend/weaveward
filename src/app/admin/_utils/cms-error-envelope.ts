import { A, D, G, pipe, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { CMS_MESSAGE } from "@/messages";

export type TCmsErrorEnvelope = {
	message: string;
	fields?: Record<string, unknown>;
	reference?: string;
};

const FIELD_LABEL: Readonly<Record<string, string>> = {
	title: CMS_MESSAGE.FIELD.TITLE,
	slug: CMS_MESSAGE.FIELD.SLUG,
	bodyMarkdown: CMS_MESSAGE.FIELD.BODY,
	excerpt: CMS_MESSAGE.FIELD.EXCERPT,
	category: CMS_MESSAGE.FIELD.CATEGORY,
	tags: CMS_MESSAGE.FIELD.TAGS,
	service: CMS_MESSAGE.FIELD.SERVICE,
	thumbnail: CMS_MESSAGE.FIELD.THUMBNAIL,
	thumbnailAlt: CMS_MESSAGE.FIELD.THUMBNAIL_ALT,
	metaTitle: CMS_MESSAGE.FIELD.META_TITLE,
	metaDescription: CMS_MESSAGE.FIELD.META_DESCRIPTION,
	version: CMS_MESSAGE.FIELD.VERSION,
};

const SPACE = " ";

const FIELD_SEPARATOR = ": ";

const ENVELOPE_PATTERN = {
	error: {
		message: P.string,
		fields: P.optional(P.record(P.string, P.unknown)),
		reference: P.optional(P.string),
	},
};

export const parseErrorEnvelope = (body: unknown): TCmsErrorEnvelope | null =>
	match(body)
		.with(ENVELOPE_PATTERN, (envelope): TCmsErrorEnvelope => envelope.error)
		.otherwise((): null => null);

const fieldText = (fields: Record<string, unknown> | undefined): string =>
	pipe(
		D.toPairs(fields ?? {}),
		A.filterMap(([key, message]): string | undefined =>
			G.isString(message)
				? `${D.get(FIELD_LABEL, key) ?? key}${FIELD_SEPARATOR}${message}`
				: undefined,
		),
		A.join(SPACE),
	);

export const envelopeMessage = (envelope: TCmsErrorEnvelope | null): string =>
	pipe(
		[
			envelope?.message || CMS_MESSAGE.SHARED.ACTION_FAILED,
			fieldText(envelope?.fields),
		],
		A.filter(S.isNotEmpty),
		A.join(SPACE),
	);
