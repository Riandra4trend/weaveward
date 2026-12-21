import { A, D, O, pipe } from "@mobily/ts-belt";
import type { z } from "zod";
import type { TErrorFields } from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceInvalid } from "../errors";
import { CHECKOUT_FIELD, type TCheckoutField } from "./schema";

const FIELD_MESSAGE: Readonly<Record<TCheckoutField, string>> = {
	[CHECKOUT_FIELD.EMAIL]: MARKETPLACE_MESSAGE.CHECKOUT.EMAIL_REQUIRED,
	[CHECKOUT_FIELD.NAME]: MARKETPLACE_MESSAGE.CHECKOUT.NAME_REQUIRED,
	[CHECKOUT_FIELD.ITEMS]: MARKETPLACE_MESSAGE.ERROR.CART_EMPTY,
	[CHECKOUT_FIELD.DISCOUNT_CODE]: MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_FOUND,
	[CHECKOUT_FIELD.PAYMENT_METHOD]:
		MARKETPLACE_MESSAGE.CHECKOUT.PAYMENT_REQUIRED,
	[CHECKOUT_FIELD.LICENSE_ACCEPTED]:
		MARKETPLACE_MESSAGE.CHECKOUT.LICENSE_REQUIRED,
};

const fieldMessage = (field: string): string =>
	pipe(
		D.get(FIELD_MESSAGE as Record<string, string>, field),
		O.getWithDefault<string>(MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT),
	);

const issueFields = (issues: z.ZodError["issues"]): TErrorFields =>
	D.fromPairs(
		A.map(issues, (issue): readonly [string, string] => {
			const field = String(issue.path[0] ?? "");
			return [field, fieldMessage(field)];
		}),
	);

export const parseMarketplaceInput = <T>(
	schema: z.ZodType<T>,
	input: unknown,
): T => {
	const parsed = schema.safeParse(input);
	if (!parsed.success) {
		throw marketplaceInvalid(
			MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT,
			issueFields(parsed.error.issues),
		);
	}
	return parsed.data;
};
