import { A, D } from "@mobily/ts-belt";
import type { z } from "zod";
import type { TErrorFields } from "@/lib/http";
import { CMS_MESSAGE } from "@/messages";
import { cmsInvalid } from "./error";
import { validateCmsMarkdown } from "./markdown";
import { safeCmsUrl } from "./safe-url";
import {
	cmsArticleInputSchema,
	cmsDeleteInputSchema,
	cmsLoginInputSchema,
	cmsPreviewInputSchema,
	type TCmsArticleInput,
} from "./schema";

type TZodIssues = z.ZodError["issues"];

const issueFields = (issues: TZodIssues): TErrorFields =>
	D.fromPairs(
		A.map(issues, (issue): readonly [string, string] => [
			String(issue.path[0]),
			issue.message,
		]),
	);

export const parseCmsArticleInput = (input: unknown): TCmsArticleInput => {
	const parsed = cmsArticleInputSchema.safeParse(input);
	if (!parsed.success) {
		throw cmsInvalid(
			CMS_MESSAGE.ERROR.FIELDS_INVALID,
			issueFields(parsed.error.issues),
		);
	}
	validateCmsMarkdown(parsed.data.bodyMarkdown);
	if (!safeCmsUrl(parsed.data.thumbnail, true)) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.THUMBNAIL_UNSAFE, {
			thumbnail: CMS_MESSAGE.ERROR.THUMBNAIL_UNSAFE_FIELD,
		});
	}
	if (parsed.data.thumbnail && !parsed.data.thumbnailAlt) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.THUMBNAIL_ALT_REQUIRED, {
			thumbnailAlt: CMS_MESSAGE.ERROR.THUMBNAIL_ALT_FIELD,
		});
	}
	return parsed.data;
};

export const parseCmsPassword = (input: unknown): string => {
	const parsed = cmsLoginInputSchema.safeParse(input);
	if (!parsed.success) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.PASSWORD_REQUIRED);
	}
	return parsed.data.password;
};

export const parseCmsPreviewMarkdown = (input: unknown): string => {
	const parsed = cmsPreviewInputSchema.safeParse(input);
	if (!parsed.success) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.PREVIEW_REQUIRED);
	}
	return parsed.data.bodyMarkdown;
};

export const parseCmsVersion = (input: unknown): number => {
	const parsed = cmsDeleteInputSchema.safeParse(input);
	if (!parsed.success) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.VERSION_REQUIRED);
	}
	return parsed.data.version;
};
