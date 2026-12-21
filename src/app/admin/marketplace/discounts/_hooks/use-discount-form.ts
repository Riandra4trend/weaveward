"use client";

import { A, D } from "@mobily/ts-belt";
import { useRouter } from "next/navigation";
import { type ChangeEvent, type FormEvent, useCallback, useState } from "react";
import type { TMarketplaceDiscount } from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { DISCOUNT_KINDS } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import { REQUEST_METHOD } from "../../../_constants/request";
import { alertOf, type TAdminAlert } from "../../../_utils/admin-alert";
import {
	discountBody,
	discountErrors,
	draftFromDiscount,
	EMPTY_DISCOUNT_DRAFT,
	hasDiscountErrors,
	type TDiscountDraft,
	type TDiscountErrors,
	type TDiscountTextField,
} from "../_utils/discount-draft";
import { sendWithFields } from "../_utils/field-request";

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

type TFieldElement = HTMLInputElement | HTMLTextAreaElement;

export type TDiscountForm = {
	draft: TDiscountDraft;
	errors: TDiscountErrors;
	busy: boolean;
	alert: TAdminAlert | null;
	success: string | null;
	change: (event: ChangeEvent<TFieldElement>) => void;
	changeKind: (event: ChangeEvent<HTMLInputElement>) => void;
	toggleActive: (event: ChangeEvent<HTMLInputElement>) => void;
	submit: (event: FormEvent<HTMLFormElement>) => void;
};

export const useDiscountForm = (
	discount: TMarketplaceDiscount | null,
): TDiscountForm => {
	const router = useRouter();
	const [draft, setDraft] = useState<TDiscountDraft>(
		discount ? draftFromDiscount(discount) : EMPTY_DISCOUNT_DRAFT,
	);
	const [errors, setErrors] = useState<TDiscountErrors>({});
	const [busy, setBusy] = useState(false);
	const [alert, setAlert] = useState<TAdminAlert | null>(null);
	const [success, setSuccess] = useState<string | null>(null);
	const patch = useCallback((next: Partial<TDiscountDraft>): void => {
		setDraft(
			(previous: TDiscountDraft): TDiscountDraft => ({
				...previous,
				...next,
			}),
		);
	}, []);
	const change = useCallback(
		(event: ChangeEvent<TFieldElement>): void => {
			const field = event.target.name as TDiscountTextField;
			patch({ [field]: event.target.value });
			setErrors(
				(previous: TDiscountErrors): TDiscountErrors =>
					D.deleteKey(previous, field),
			);
		},
		[patch],
	);
	const changeKind = useCallback(
		(event: ChangeEvent<HTMLInputElement>): void => {
			const value = event.target.value;
			const kind = A.find(DISCOUNT_KINDS, (item): boolean => item === value);
			if (kind) {
				patch({ kind });
			}
		},
		[patch],
	);
	const toggleActive = useCallback(
		(event: ChangeEvent<HTMLInputElement>): void =>
			patch({ active: event.target.checked }),
		[patch],
	);
	const save = useCallback(async (): Promise<void> => {
		setBusy(true);
		const failure = await sendWithFields(
			discount
				? adminApiPath(ADMIN_API_SEGMENT.DISCOUNTS, discount.id)
				: adminApiPath(ADMIN_API_SEGMENT.DISCOUNTS),
			discount ? REQUEST_METHOD.PUT : REQUEST_METHOD.POST,
			discountBody(draft),
		);
		setBusy(false);
		if (failure === null) {
			setSuccess(discount ? DM.UPDATED : DM.CREATED);
			if (!discount) {
				setDraft(EMPTY_DISCOUNT_DRAFT);
			}
			router.refresh();
			return;
		}
		if (failure.status === HTTP_STATUS.UNAUTHORIZED) {
			router.replace(ROUTE.ADMIN_LOGIN);
		}
		setErrors(failure.fields);
		setAlert(failure.alert);
	}, [discount, draft, router]);
	const submit = useCallback(
		(event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			const next = discountErrors(draft);
			setErrors(next);
			setSuccess(null);
			setAlert(hasDiscountErrors(next) ? alertOf(DM.FORM_INVALID) : null);
			if (!hasDiscountErrors(next)) {
				void save();
			}
		},
		[draft, save],
	);
	return {
		draft,
		errors,
		busy,
		alert,
		success,
		change,
		changeKind,
		toggleActive,
		submit,
	};
};
