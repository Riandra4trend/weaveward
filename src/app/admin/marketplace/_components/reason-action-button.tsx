"use client";

import { type ChangeEvent, type FC, type ReactElement, useId } from "react";
import type { TRequestMethod } from "../../_constants/request";
import { BUTTON_TONE, type TButtonTone } from "../_constants/tone";
import { useReasonAction } from "../_hooks/use-reason-action";
import { buttonToneClass } from "../_utils/tone-class";
import styles from "../marketplace-admin.module.css";
import { ActionFeedback } from "./action-feedback";
import { ConfirmDialog } from "./confirm-dialog";

type TReasonActionButtonProps = {
	label: string;
	path: string;
	method: TRequestMethod;
	body?: Record<string, unknown>;
	title: string;
	message: string;
	reasonLabel: string;
	reasonHint?: string;
	success: string;
	tone?: TButtonTone;
};

const REASON_MAX_LENGTH = 500;

export const ReasonActionButton: FC<TReasonActionButtonProps> = (
	props,
): ReactElement => {
	const tone = props.tone ?? BUTTON_TONE.DANGER;
	const reasonId = useId();
	const hintId = useId();
	const state = useReasonAction({
		path: props.path,
		method: props.method,
		body: props.body,
		success: props.success,
	});
	return (
		<div>
			<button
				type="button"
				className={buttonToneClass(tone)}
				onClick={state.dialog.open}
				disabled={state.action.busy}
				aria-busy={state.action.busy}
			>
				{props.label}
			</button>
			<ConfirmDialog
				dialog={state.dialog}
				title={props.title}
				message={props.message}
				confirmLabel={props.label}
				tone={tone}
				busy={state.action.busy}
				onConfirm={state.confirm}
			>
				<div className={styles.field}>
					<label className={styles.label} htmlFor={reasonId}>
						{props.reasonLabel}
					</label>
					<textarea
						id={reasonId}
						className={styles.textarea}
						value={state.reason}
						maxLength={REASON_MAX_LENGTH}
						aria-describedby={props.reasonHint ? hintId : undefined}
						onChange={(event: ChangeEvent<HTMLTextAreaElement>): void =>
							state.setReason(event.target.value)
						}
					/>
					{props.reasonHint ? (
						<p id={hintId} className={styles.hint}>
							{props.reasonHint}
						</p>
					) : null}
				</div>
			</ConfirmDialog>
			<ActionFeedback error={state.action.error} success={state.success} />
		</div>
	);
};
