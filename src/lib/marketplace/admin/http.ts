import "server-only";
import { A, D } from "@mobily/ts-belt";
import type { z } from "zod";
import {
	cmsContext,
	cmsJson,
	cmsRoute,
	requireCmsAuth,
	requireCmsOrigin,
} from "@/lib/cms";
import {
	readJsonBody,
	type TErrorFields,
	type TRequestContext,
} from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS, type THttpStatus } from "@/shared/http";
import { marketplaceDatabase } from "../database";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceInvalid } from "../errors";

export type TAdminRequest = {
	request: Request;
	context: TRequestContext;
	db: TMarketplaceDatabase;
	now: number;
};

const READ_METHODS: readonly string[] = ["GET", "HEAD"];
const ADMIN_BODY_BYTES = 256_000;
const FIELD_PATH_SEPARATOR = ".";

export const adminRoute = (
	route: string,
	request: Request,
	run: (admin: TAdminRequest) => Promise<Response>,
): Promise<Response> => {
	const context = cmsContext(route, request);
	return cmsRoute(context, async (): Promise<Response> => {
		if (!A.includes(READ_METHODS, request.method)) {
			requireCmsOrigin(request);
		}
		await requireCmsAuth(request, context);
		return run({
			request,
			context,
			db: await marketplaceDatabase(),
			now: Date.now(),
		});
	});
};

export const adminJson = (
	admin: TAdminRequest,
	body: unknown,
	status: THttpStatus = HTTP_STATUS.OK,
): Response => cmsJson(body, status, admin.context);

const issueFields = (issues: z.ZodError["issues"]): TErrorFields =>
	D.fromPairs(
		A.map(issues, (issue): readonly [string, string] => [
			A.join(A.map(issue.path, String), FIELD_PATH_SEPARATOR),
			issue.message,
		]),
	);

export const parseAdminInput = <T>(schema: z.ZodType<T>, input: unknown): T => {
	const parsed = schema.safeParse(input);
	if (!parsed.success) {
		throw marketplaceInvalid(
			MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT,
			issueFields(parsed.error.issues),
		);
	}
	return parsed.data;
};

export const readAdminInput = async <T>(
	admin: TAdminRequest,
	schema: z.ZodType<T>,
): Promise<T> =>
	parseAdminInput(schema, await readJsonBody(admin.request, ADMIN_BODY_BYTES));

export const searchParamsOf = (request: Request): Record<string, string> =>
	D.fromPairs([...new URL(request.url).searchParams.entries()]);
