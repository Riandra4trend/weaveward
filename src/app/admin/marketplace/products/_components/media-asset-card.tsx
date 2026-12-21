"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import { ConfirmDialog } from "../../_components/confirm-dialog";
import { StatusPill } from "../../_components/status-pill";
import { BUTTON_TONE } from "../../_constants/tone";
import { fillTemplate, formatBytes } from "../../_utils/format";
import { assetStatusLabel } from "../../_utils/labels";
import { assetStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";
import type { TAssetCardControl } from "../_hooks/use-files-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import { MediaDropZone } from "./media-drop-zone";
import local from "./media-panels.module.css";

type TMediaAssetCardProps = {
	card: TAssetCardControl;
};

export const MediaAssetCard: FC<TMediaAssetCardProps> = (
	props,
): ReactElement => {
	const card = props.card;
	const model = card.model;
	const names = { name: model.title };
	return (
		<article className={styles.card}>
			<div className={styles.cardRow}>
				<h3 className={local.itemTitle}>{model.title}</h3>
				<StatusPill
					label={assetStatusLabel(model.status)}
					tone={assetStatusTone(model.status)}
				/>
			</div>
			<dl className={local.facts}>
				<div>
					<dt>{MEDIA_MESSAGE.FILE_KEY}</dt>
					<dd className={model.objectKey ? styles.mono : styles.muted}>
						{model.objectKey ?? MEDIA_MESSAGE.FILE_NONE}
					</dd>
				</div>
				<div>
					<dt>{MEDIA_MESSAGE.FILE_SIZE}</dt>
					<dd>{formatBytes(model.size)}</dd>
				</div>
			</dl>
			<MediaDropZone
				title={fillTemplate(MEDIA_MESSAGE.FILE_DROP_LABEL, names)}
				hint={model.hint}
				buttonLabel={
					model.objectKey
						? MEDIA_MESSAGE.REPLACE_FILE
						: MEDIA_MESSAGE.UPLOAD_FILE
				}
				accept={model.accept}
				upload={card.upload}
			/>
			{model.objectKey ? (
				<div className={styles.actions}>
					<button
						type="button"
						className={styles.buttonDanger}
						onClick={card.askRemove}
						disabled={card.removal.busy || card.upload.busy}
					>
						{MEDIA_MESSAGE.REMOVE_FILE}
					</button>
				</div>
			) : null}
			<ActionFeedback error={null} success={card.removal.success} />
			<ConfirmDialog
				dialog={card.dialog}
				title={fillTemplate(MEDIA_MESSAGE.REMOVE_FILE_TITLE, names)}
				message={MEDIA_MESSAGE.REMOVE_FILE_MESSAGE}
				confirmLabel={MARKETPLACE_MESSAGE.ADMIN.DELETE}
				tone={BUTTON_TONE.DANGER}
				busy={card.removal.busy}
				onConfirm={card.confirmRemove}
			>
				<ActionFeedback error={card.removal.error} success={null} />
			</ConfirmDialog>
		</article>
	);
};
