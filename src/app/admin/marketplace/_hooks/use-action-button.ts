"use client";

import { useCallback } from "react";
import {
	type TAdminAction,
	type TAdminActionRequest,
	useAdminAction,
} from "./use-admin-action";
import { type TDialogControl, useDialog } from "./use-dialog";

export type TActionButtonOptions = TAdminActionRequest & {
	confirmed: boolean;
};

export type TActionButtonState = {
	action: TAdminAction;
	dialog: TDialogControl;
	trigger: () => void;
	confirm: () => void;
};

export const useActionButton = (
	options: TActionButtonOptions,
): TActionButtonState => {
	const action = useAdminAction();
	const dialog = useDialog();
	const { confirmed, ...request } = options;
	const execute = useCallback(async (): Promise<void> => {
		await action.run(request);
		dialog.close();
	}, [action, dialog, request]);
	const trigger = useCallback((): void => {
		if (confirmed) {
			dialog.open();
			return;
		}
		void execute();
	}, [confirmed, dialog, execute]);
	const confirm = useCallback((): void => {
		void execute();
	}, [execute]);
	return { action, dialog, trigger, confirm };
};
