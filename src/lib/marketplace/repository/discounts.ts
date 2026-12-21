import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TDiscountKind } from "../constants";
import type {
	TMarketplaceBinding,
	TMarketplaceDatabase,
} from "../database/types";
import {
	marketplaceConflict,
	marketplaceInvalid,
	marketplaceNotFound,
} from "../errors";
import {
	DISCOUNT_REJECTION,
	discountRejection,
	type TDiscountRejection,
} from "../pricing";
import {
	discountInputSchema,
	type TDiscountInput,
	type TDiscountInputValues,
	type TMarketplaceDiscount,
} from "../schema/commerce";
import {
	changedRows,
	fromFlag,
	isUniqueViolation,
	newId,
	toFlag,
} from "./shared";

type TDiscountRow = {
	id: string;
	code: string;
	description: string;
	kind: TDiscountKind;
	value: number;
	min_subtotal_idr: number;
	max_redemptions: number | null;
	redemptions: number;
	starts_at: number | null;
	ends_at: number | null;
	active: number;
	created_at: number;
	updated_at: number;
};

const SQL = {
	ALL: "SELECT * FROM mp_discounts ORDER BY created_at DESC, code",
	BY_ID: "SELECT * FROM mp_discounts WHERE id = ?",
	BY_CODE: "SELECT * FROM mp_discounts WHERE code = ?",
	INSERT:
		"INSERT INTO mp_discounts (code, description, kind, value, min_subtotal_idr, max_redemptions, starts_at, ends_at, active, id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
	UPDATE:
		"UPDATE mp_discounts SET code = ?, description = ?, kind = ?, value = ?, min_subtotal_idr = ?, max_redemptions = ?, starts_at = ?, ends_at = ?, active = ?, updated_at = ? WHERE id = ?",
	REDEEM:
		"UPDATE mp_discounts SET redemptions = redemptions + 1, updated_at = ? WHERE code = ? AND (max_redemptions IS NULL OR redemptions < max_redemptions)",
} as const;

const toDiscount = (row: TDiscountRow): TMarketplaceDiscount => ({
	id: row.id,
	code: row.code,
	description: row.description,
	kind: row.kind,
	value: row.value,
	minSubtotalIdr: row.min_subtotal_idr,
	maxRedemptions: row.max_redemptions,
	redemptions: row.redemptions,
	startsAt: row.starts_at,
	endsAt: row.ends_at,
	active: fromFlag(row.active),
	createdAt: row.created_at,
	updatedAt: row.updated_at,
});

const discountWriteValues = (input: TDiscountInput): TMarketplaceBinding[] => [
	input.code,
	input.description,
	input.kind,
	input.value,
	input.minSubtotalIdr,
	input.maxRedemptions,
	input.startsAt,
	input.endsAt,
	toFlag(input.active),
];

const rethrowConflict = (error: unknown): never => {
	if (isUniqueViolation(error)) {
		throw marketplaceConflict(MARKETPLACE_MESSAGE.ERROR.DISCOUNT_CODE_IN_USE);
	}
	throw error;
};

const rejectionMessage = (rejection: TDiscountRejection): string =>
	match(rejection)
		.with(
			DISCOUNT_REJECTION.INACTIVE,
			(): string => MARKETPLACE_MESSAGE.ERROR.DISCOUNT_INACTIVE,
		)
		.with(
			DISCOUNT_REJECTION.NOT_STARTED,
			(): string => MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_STARTED,
		)
		.with(
			DISCOUNT_REJECTION.EXPIRED,
			(): string => MARKETPLACE_MESSAGE.ERROR.DISCOUNT_EXPIRED,
		)
		.with(
			DISCOUNT_REJECTION.EXHAUSTED,
			(): string => MARKETPLACE_MESSAGE.ERROR.DISCOUNT_EXHAUSTED,
		)
		.with(
			DISCOUNT_REJECTION.BELOW_MINIMUM,
			(): string => MARKETPLACE_MESSAGE.ERROR.DISCOUNT_MINIMUM,
		)
		.exhaustive();

const requireDiscount = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TMarketplaceDiscount> => {
	const row = await db.prepare(SQL.BY_ID).bind(id).first<TDiscountRow>();
	if (!row) {
		throw marketplaceNotFound(MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_FOUND);
	}
	return toDiscount(row);
};

export const createDiscount = async (
	db: TMarketplaceDatabase,
	values: TDiscountInputValues,
	now: number,
): Promise<TMarketplaceDiscount> => {
	const input = discountInputSchema.parse(values);
	const id = newId();
	await db
		.prepare(SQL.INSERT)
		.bind(...discountWriteValues(input), id, now, now)
		.run()
		.catch(rethrowConflict);
	return requireDiscount(db, id);
};

export const updateDiscount = async (
	db: TMarketplaceDatabase,
	id: string,
	values: TDiscountInputValues,
	now: number,
): Promise<TMarketplaceDiscount> => {
	const input = discountInputSchema.parse(values);
	await db
		.prepare(SQL.UPDATE)
		.bind(...discountWriteValues(input), now, id)
		.run()
		.catch(rethrowConflict);
	return requireDiscount(db, id);
};

export const listDiscounts = async (
	db: TMarketplaceDatabase,
): Promise<TMarketplaceDiscount[]> => {
	const rows = await db.prepare(SQL.ALL).all<TDiscountRow>();
	return [...A.map(rows.results, toDiscount)];
};

export const getDiscountByCode = async (
	db: TMarketplaceDatabase,
	code: string,
): Promise<TMarketplaceDiscount | null> => {
	const row = await db.prepare(SQL.BY_CODE).bind(code).first<TDiscountRow>();
	return row ? toDiscount(row) : null;
};

export const validateDiscountCode = async (
	db: TMarketplaceDatabase,
	code: string,
	subtotalIdr: number,
	now: number,
): Promise<TMarketplaceDiscount> => {
	const discount = await getDiscountByCode(db, code);
	if (!discount) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_FOUND);
	}
	const rejection = discountRejection(discount, subtotalIdr, now);
	if (rejection !== null) {
		throw marketplaceInvalid(rejectionMessage(rejection));
	}
	return discount;
};

export const redeemDiscount = async (
	db: TMarketplaceDatabase,
	code: string,
	now: number,
): Promise<boolean> => {
	const result = await db.prepare(SQL.REDEEM).bind(now, code).run();
	return changedRows(result) > 0;
};
