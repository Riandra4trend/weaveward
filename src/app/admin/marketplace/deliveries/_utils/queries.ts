import { A, D, pipe } from "@mobily/ts-belt";
import {
	adminDeliveryQuerySchema,
	adminEmailQuerySchema,
	type TAdminDeliveryQueryInput,
	type TAdminEmailQueryInput,
} from "@/lib/marketplace/admin";
import { DELIVERY_PARAM, EMAIL_PARAM } from "../_constants/params";

export const deliveryQuery = (
	params: Record<string, string>,
): TAdminDeliveryQueryInput =>
	adminDeliveryQuerySchema.parse({
		status: params[DELIVERY_PARAM.STATUS],
		kind: params[DELIVERY_PARAM.KIND],
		page: params[DELIVERY_PARAM.PAGE],
	});

export const emailQuery = (
	params: Record<string, string>,
): TAdminEmailQueryInput =>
	adminEmailQuerySchema.parse({
		status: params[EMAIL_PARAM.STATUS],
		template: params[EMAIL_PARAM.TEMPLATE],
		page: params[EMAIL_PARAM.PAGE],
	});

export const keptParams = (
	params: Record<string, string>,
	keys: readonly string[],
): readonly (readonly [string, string])[] =>
	pipe(
		D.toPairs(params),
		A.filter(([key]: readonly [string, string]): boolean =>
			A.includes(keys, key),
		),
	);
