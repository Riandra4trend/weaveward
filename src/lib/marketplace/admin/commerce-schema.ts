import type { z } from "zod";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { discountInputSchema, licenseUpdateSchema } from "../schema/commerce";

const ENDS_AT_FIELD = "endsAt";

export const discountWindowValid = (
	startsAt: number | null,
	endsAt: number | null,
): boolean => startsAt === null || endsAt === null || endsAt > startsAt;

export const adminDiscountInputSchema = discountInputSchema.refine(
	(input): boolean => discountWindowValid(input.startsAt, input.endsAt),
	{
		message: MARKETPLACE_MESSAGE.ADMIN_ERROR.DISCOUNT_WINDOW_INVALID,
		path: [ENDS_AT_FIELD],
	},
);

export const adminLicenseInputSchema = licenseUpdateSchema.omit({ tier: true });

export type TAdminLicenseInput = z.infer<typeof adminLicenseInputSchema>;
