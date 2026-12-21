"use client";

import { type FC, type ReactElement, type ReactNode, useId } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TButtonTone } from "../_constants/tone";
import type { TDialogControl } from "../_hooks/use-dialog";
import { buttonToneClass } from "../_utils/tone-class";
import styles from "../marketplace-admin.module.css";

type TConfirmDialogProps = {
	dialog: TDialogControl;
	title: string;
	message: string;
	confirmLabel: string;
	tone: TButtonTone;
	busy: boolean;
	onConfirm: () => void;
	children?: ReactNode;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const ConfirmDialog: FC<TConfirmDialogProps> = (props): ReactElement => {
	const titleId = useId();
	const messageId = useId();
	return (
		<dialog
			ref={props.dialog.ref}
			className={styles.dialog}
			aria-labelledby={titleId}
			aria-describedby={messageId}
		>
			<div className={styles.dialogBody}>
				<h2 id={titleId} className={styles.panelTitle}>
					{props.title}
				</h2>
				<p id={messageId} className={styles.muted}>
					{props.message}
				</p>
				{props.children}
				<div className={styles.dialogActions}>
					<button
						type="button"
						className={styles.buttonSecondary}
						onClick={props.dialog.close}
						disabled={props.busy}
					>
						{SHELL.CANCEL}
					</button>
					<button
						type="button"
						className={buttonToneClass(props.tone)}
						onClick={props.onConfirm}
						disabled={props.busy}
					>
						{props.busy ? SHELL.WORKING : props.confirmLabel}
					</button>
				</div>
			</div>
		</dialog>
	);
};
