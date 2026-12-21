"use client";

import type { FC, ReactElement } from "react";
import type { TRequestMethod } from "../../_constants/request";
import { BUTTON_TONE, type TButtonTone } from "../_constants/tone";
import { useActionButton } from "../_hooks/use-action-button";
import { buttonToneClass } from "../_utils/tone-class";
import { ActionFeedback } from "./action-feedback";
import { ConfirmDialog } from "./confirm-dialog";

export type TActionConfirm = {
	title: string;
	message: string;
};

type TActionButtonProps = {
	label: string;
	path: string;
	method: TRequestMethod;
	body?: unknown;
	success?: string;
	tone?: TButtonTone;
	confirm?: TActionConfirm;
};

export const ActionButton: FC<TActionButtonProps> = (props): ReactElement => {
	const tone = props.tone ?? BUTTON_TONE.SECONDARY;
	const button = useActionButton({
		path: props.path,
		method: props.method,
		body: props.body,
		success: props.success,
		confirmed: Boolean(props.confirm),
	});
	return (
		<div>
			<button
				type="button"
				className={buttonToneClass(tone)}
				onClick={button.trigger}
				disabled={button.action.busy}
				aria-busy={button.action.busy}
			>
				{props.label}
			</button>
			{props.confirm ? (
				<ConfirmDialog
					dialog={button.dialog}
					title={props.confirm.title}
					message={props.confirm.message}
					confirmLabel={props.label}
					tone={tone}
					busy={button.action.busy}
					onConfirm={button.confirm}
				/>
			) : null}
			<ActionFeedback
				error={button.action.error}
				success={button.action.success}
			/>
		</div>
	);
};
