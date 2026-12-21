"use client";

import { D, G } from "@mobily/ts-belt";
import { useCallback, useState } from "react";
import type { TRequestMethod } from "../../_constants/request";
import { fillTemplate } from "../_utils/format";
import { type TAdminAction, useAdminAction } from "./use-admin-action";
import { type TDialogControl, useDialog } from "./use-dialog";

export type TReasonActionOptions = {
	path: string;
	method: TRequestMethod;
	body?: Record<string, unknown>;
	success: string;
};

export type TReasonActionState = {
	action: TAdminAction;
	dialog: TDialogControl;
	reason: string;
	setReason: (reason: string) => void;
	success: string | null;
	confirm: () => void;
};

const numericFields = (result: unknown): Record<string, number> =>
	G.isObject(result)
		? (D.filter(result as Record<string, unknown>, G.isNumber) as Record<
				string,
				number
			>)
		: {};

export const useReasonAction = (
	options: TReasonActionOptions,
): TReasonActionState => {
	const action = useAdminAction();
	const dialog = useDialog();
	const [reason, setReason] = useState("");
	const [success, setSuccess] = useState<string | null>(null);
	const { path, method, body, success: template } = options;
	const execute = useCallback(async (): Promise<void> => {
		setSuccess(null);
		const result = await action.run<unknown>({
			path,
			method,
			body: { ...body, reason },
			success: template,
		});
		dialog.close();
		if (result !== null) {
			setReason("");
			setSuccess(fillTemplate(template, numericFields(result)));
		}
	}, [action, dialog, path, method, body, reason, template]);
	const confirm = useCallback((): void => {
		void execute();
	}, [execute]);
	return { action, dialog, reason, setReason, success, confirm };
};
