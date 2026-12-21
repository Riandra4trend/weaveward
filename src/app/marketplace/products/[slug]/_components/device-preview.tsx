"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_DOM_ID, scopedDomId } from "../_constants/product";
import {
	type TPreviewPages,
	useDevicePreview,
} from "../_hooks/use-device-preview";
import { DeviceFrame } from "./device-frame";
import { PreviewControls } from "./preview-controls";
import styles from "./preview.module.css";

export type TDevicePreviewProps = {
	name: string;
	previews: TPreviewPages;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const DevicePreview: FC<TDevicePreviewProps> = (props): ReactElement => {
	const state = useDevicePreview(props.name, props.previews);
	const pageTab = scopedDomId(
		PRODUCT_DOM_ID.PREVIEW_PAGE_TAB,
		state.pages.selected,
	);
	const deviceTab = scopedDomId(
		PRODUCT_DOM_ID.PREVIEW_DEVICE_TAB,
		state.devices.selected,
	);
	return (
		<section
			className={styles.preview}
			aria-labelledby={PRODUCT_DOM_ID.PREVIEW_TITLE}
		>
			<div className={styles.heading}>
				<h2 id={PRODUCT_DOM_ID.PREVIEW_TITLE} className={styles.title}>
					{PRODUCT.PREVIEW_TITLE}
				</h2>
				<p className={styles.intro}>{PRODUCT.PREVIEW_INTRO}</p>
			</div>
			<PreviewControls previews={props.previews} state={state} />
			<div
				role="tabpanel"
				id={PRODUCT_DOM_ID.PREVIEW_PANEL}
				aria-labelledby={`${pageTab} ${deviceTab}`}
				className={styles.panel}
			>
				<DeviceFrame
					device={state.device}
					address={state.page.path}
					capture={state.capture}
					alt={state.alt}
					viewportLabel={state.viewportLabel}
				/>
			</div>
		</section>
	);
};
