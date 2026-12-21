"use client";

import { D } from "@mobily/ts-belt";
import { type ChangeEvent, type FormEvent, useCallback, useState } from "react";
import type { TMarketplaceCategory } from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../_constants/request";
import {
	type TAdminAction,
	type TAdminActionRequest,
	useAdminAction,
} from "../../_hooks/use-admin-action";
import {
	categoryCreateBody,
	categoryErrors,
	categoryUpdateBody,
	draftFromCategory,
	EMPTY_CATEGORY_DRAFT,
	hasCategoryErrors,
	type TCategoryDraft,
	type TCategoryErrors,
	type TCategoryField,
} from "../_utils/category-draft";

const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

type TFieldElement = HTMLInputElement | HTMLTextAreaElement;

export type TCategoryFormOptions = {
	category: TMarketplaceCategory | null;
	onSaved?: () => void;
};

export type TCategoryForm = {
	draft: TCategoryDraft;
	errors: TCategoryErrors;
	action: TAdminAction;
	change: (event: ChangeEvent<TFieldElement>) => void;
	submit: (event: FormEvent<HTMLFormElement>) => void;
};

const saveRequest = (
	category: TMarketplaceCategory | null,
	draft: TCategoryDraft,
): TAdminActionRequest =>
	category === null
		? {
				path: adminApiPath(ADMIN_API_SEGMENT.CATEGORIES),
				method: REQUEST_METHOD.POST,
				body: categoryCreateBody(draft),
				success: C.CREATED,
			}
		: {
				path: adminApiPath(ADMIN_API_SEGMENT.CATEGORIES, category.slug),
				method: REQUEST_METHOD.PUT,
				body: categoryUpdateBody(draft),
				success: C.UPDATED,
			};

export const useCategoryForm = (
	options: TCategoryFormOptions,
): TCategoryForm => {
	const action = useAdminAction();
	const [draft, setDraft] = useState<TCategoryDraft>(
		options.category
			? draftFromCategory(options.category)
			: EMPTY_CATEGORY_DRAFT,
	);
	const [errors, setErrors] = useState<TCategoryErrors>({});
	const change = useCallback((event: ChangeEvent<TFieldElement>): void => {
		const field = event.target.name as TCategoryField;
		const value = event.target.value;
		setDraft(
			(previous: TCategoryDraft): TCategoryDraft => ({
				...previous,
				[field]: value,
			}),
		);
		setErrors(
			(previous: TCategoryErrors): TCategoryErrors =>
				D.deleteKey(previous, field),
		);
	}, []);
	const save = useCallback(async (): Promise<void> => {
		const result = await action.run<unknown>(
			saveRequest(options.category, draft),
		);
		if (result === null) {
			return;
		}
		if (options.category === null) {
			setDraft(EMPTY_CATEGORY_DRAFT);
		}
		options.onSaved?.();
	}, [action, draft, options]);
	const submit = useCallback(
		(event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			const next = categoryErrors(draft, options.category === null);
			setErrors(next);
			if (!hasCategoryErrors(next)) {
				void save();
			}
		},
		[draft, options.category, save],
	);
	return { draft, errors, action, change, submit };
};
