"use client";

import type { FC, ReactElement } from "react";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { MEDIA_MESSAGE, MEDIA_MOVE } from "../_utils/media-constants";

type TMediaOrderControlsProps = {
	name: string;
	index: number;
	count: number;
	onMove: (index: number, offset: number) => void;
	onRemove: (index: number) => void;
};

export const MediaOrderControls: FC<TMediaOrderControlsProps> = (
	props,
): ReactElement => {
	const names = { name: props.name };
	return (
		<div className={styles.actions}>
			<button
				type="button"
				className={styles.buttonGhost}
				disabled={props.index === 0}
				aria-label={fillTemplate(MEDIA_MESSAGE.MOVE_ITEM_UP, names)}
				onClick={(): void => props.onMove(props.index, MEDIA_MOVE.UP)}
			>
				{MEDIA_MESSAGE.MOVE_UP}
			</button>
			<button
				type="button"
				className={styles.buttonGhost}
				disabled={props.index === props.count - 1}
				aria-label={fillTemplate(MEDIA_MESSAGE.MOVE_ITEM_DOWN, names)}
				onClick={(): void => props.onMove(props.index, MEDIA_MOVE.DOWN)}
			>
				{MEDIA_MESSAGE.MOVE_DOWN}
			</button>
			<button
				type="button"
				className={styles.buttonDanger}
				aria-label={fillTemplate(MEDIA_MESSAGE.REMOVE_ITEM, names)}
				onClick={(): void => props.onRemove(props.index)}
			>
				{MEDIA_MESSAGE.REMOVE}
			</button>
		</div>
	);
};
