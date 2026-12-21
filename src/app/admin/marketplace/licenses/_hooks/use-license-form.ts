"use client";

import { D } from "@mobily/ts-belt";
import { type ChangeEvent, type FormEvent, useCallback, useState } from "react";
import type { TMarketplaceLicense } from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../_constants/request";
import {
	type TAdminAction,
	useAdminAction,
} from "../../_hooks/use-admin-action";
import {
	draftFromLicense,
	hasLicenseErrors,
	licenseBody,
	licenseErrors,
	multiplierBasisPoints,
	multiplierExample,
	type TLicenseDraft,
	type TLicenseErrors,
	type TLicenseTextField,
} from "../_utils/license-draft";

const L = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.LICENSES;

export type TLicenseForm = {
	draft: TLicenseDraft;
	errors: TLicenseErrors;
	example: string;
	action: TAdminAction;
	change: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
	toggleActive: (event: ChangeEvent<HTMLInputElement>) => void;
	submit: (event: FormEvent<HTMLFormElement>) => void;
};

export const useLicenseForm = (license: TMarketplaceLicense): TLicenseForm => {
	const action = useAdminAction();
	const [draft, setDraft] = useState<TLicenseDraft>(draftFromLicense(license));
	const [errors, setErrors] = useState<TLicenseErrors>({});
	const change = useCallback(
		(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
			const field = event.target.name as TLicenseTextField;
			const value = event.target.value;
			setDraft(
				(previous: TLicenseDraft): TLicenseDraft => ({
					...previous,
					[field]: value,
				}),
			);
			setErrors(
				(previous: TLicenseErrors): TLicenseErrors =>
					D.deleteKey(previous, field),
			);
		},
		[],
	);
	const toggleActive = useCallback(
		(event: ChangeEvent<HTMLInputElement>): void => {
			const active = event.target.checked;
			setDraft(
				(previous: TLicenseDraft): TLicenseDraft => ({
					...previous,
					active,
				}),
			);
		},
		[],
	);
	const submit = useCallback(
		(event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			const next = licenseErrors(draft);
			setErrors(next);
			if (hasLicenseErrors(next)) {
				return;
			}
			void action.run<unknown>({
				path: adminApiPath(ADMIN_API_SEGMENT.LICENSES, license.tier),
				method: REQUEST_METHOD.PUT,
				body: licenseBody(draft),
				success: L.SAVED,
			});
		},
		[action, draft, license.tier],
	);
	return {
		draft,
		errors,
		example: multiplierExample(multiplierBasisPoints(draft.multiplier)),
		action,
		change,
		toggleActive,
		submit,
	};
};
