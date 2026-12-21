"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TProductPreview } from "@/lib/marketplace";
import type { TDeviceCapture } from "@/lib/marketplace/constants";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TPreviewsPanel } from "../_hooks/use-previews-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import {
	PREVIEW_DEVICES,
	PREVIEW_FIELD,
	type TPreviewField,
} from "../_utils/media-preview";
import { MediaCaptureField } from "./media-capture-field";
import { MediaOrderControls } from "./media-order-controls";
import local from "./media-panels.module.css";

type TMediaPreviewPageProps = {
	preview: TProductPreview;
	index: number;
	count: number;
	previews: TPreviewsPanel;
};

type TPageFieldProps = TMediaPreviewPageProps & {
	field: TPreviewField;
	label: string;
	hint?: string;
};

const HINT = "hint";

const PageField: FC<TPageFieldProps> = (props): ReactElement => {
	const id = props.previews.fieldId(props.index, props.field);
	const hintId = props.previews.fieldId(props.index, `${props.field}${HINT}`);
	return (
		<div className={styles.field}>
			<label htmlFor={id} className={styles.label}>
				{props.label}
			</label>
			<input
				id={id}
				type="text"
				className={styles.input}
				value={props.preview[props.field]}
				aria-describedby={props.hint ? hintId : undefined}
				onChange={(event): void =>
					props.previews.setField(props.index, props.field, event.target.value)
				}
			/>
			{props.hint ? (
				<p id={hintId} className={styles.hint}>
					{props.hint}
				</p>
			) : null}
		</div>
	);
};

export const MediaPreviewPage: FC<TMediaPreviewPageProps> = (
	props,
): ReactElement => {
	const legend = fillTemplate(MEDIA_MESSAGE.PAGE_LEGEND, {
		index: props.index + 1,
	});
	const name = props.preview.name || legend;
	return (
		<li>
			<fieldset
				id={props.previews.pageId(props.index)}
				className={local.page}
				tabIndex={-1}
			>
				<legend>{legend}</legend>
				<MediaOrderControls
					name={name}
					index={props.index}
					count={props.count}
					onMove={props.previews.move}
					onRemove={props.previews.remove}
				/>
				<div className={styles.grid3}>
					<PageField
						{...props}
						field={PREVIEW_FIELD.KEY}
						label={MEDIA_MESSAGE.PAGE_KEY_LABEL}
						hint={MEDIA_MESSAGE.PAGE_KEY_HINT}
					/>
					<PageField
						{...props}
						field={PREVIEW_FIELD.NAME}
						label={MEDIA_MESSAGE.PAGE_NAME_LABEL}
					/>
					<PageField
						{...props}
						field={PREVIEW_FIELD.PATH}
						label={MEDIA_MESSAGE.PAGE_PATH_LABEL}
						hint={MEDIA_MESSAGE.PAGE_PATH_HINT}
					/>
				</div>
				<div className={local.captures}>
					{A.map(
						PREVIEW_DEVICES,
						(device: TDeviceCapture): ReactElement => (
							<MediaCaptureField
								key={device}
								index={props.index}
								pageName={name}
								device={device}
								capture={props.preview[device]}
								previews={props.previews}
							/>
						),
					)}
				</div>
			</fieldset>
		</li>
	);
};
