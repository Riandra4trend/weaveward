"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TDeviceCapture } from "@/lib/marketplace/constants/product";
import type { TProductPreview } from "@/lib/marketplace/schema/media";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ORIENTATION,
	PREVIEW_DEVICES,
	PRODUCT_DOM_ID,
	scopedDomId,
} from "../_constants/product";
import type {
	TDevicePreview,
	TPreviewPages,
} from "../_hooks/use-device-preview";
import styles from "./preview.module.css";

export type TPreviewControlsProps = {
	previews: TPreviewPages;
	state: TDevicePreview;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const PreviewControls: FC<TPreviewControlsProps> = (
	props,
): ReactElement => {
	const state = props.state;
	return (
		<div className={cn(styles.controls, state.manyPages && styles.manyPages)}>
			<div
				role="tablist"
				aria-label={PRODUCT.PREVIEW_PAGES_LABEL}
				aria-orientation={ORIENTATION.HORIZONTAL}
				className={styles.pageTabs}
				onKeyDown={state.pages.onKeyDown}
			>
				{A.mapWithIndex(
					props.previews,
					(index: number, page: TProductPreview): ReactElement => (
						<button
							key={page.key}
							ref={state.pages.register(index)}
							type="button"
							role="tab"
							id={scopedDomId(PRODUCT_DOM_ID.PREVIEW_PAGE_TAB, index)}
							aria-selected={state.pages.selected === index}
							aria-controls={PRODUCT_DOM_ID.PREVIEW_PANEL}
							tabIndex={state.pages.selected === index ? 0 : -1}
							className={styles.pageTab}
							onClick={(): void => state.pages.select(index)}
						>
							{page.name}
						</button>
					),
				)}
			</div>
			<div className={styles.pageSelect}>
				<label htmlFor={PRODUCT_DOM_ID.PREVIEW_PAGE_SELECT}>
					{PRODUCT.PREVIEW_PAGE_SELECT}
				</label>
				<select
					id={PRODUCT_DOM_ID.PREVIEW_PAGE_SELECT}
					value={state.pages.selected}
					onChange={state.selectPage}
				>
					{A.mapWithIndex(
						props.previews,
						(index: number, page: TProductPreview): ReactElement => (
							<option key={page.key} value={index}>
								{page.name}
							</option>
						),
					)}
				</select>
			</div>
			<div
				role="tablist"
				aria-label={PRODUCT.PREVIEW_DEVICES_LABEL}
				aria-orientation={ORIENTATION.HORIZONTAL}
				className={styles.deviceTabs}
				onKeyDown={state.devices.onKeyDown}
			>
				{A.mapWithIndex(
					PREVIEW_DEVICES,
					(index: number, device: TDeviceCapture): ReactElement => (
						<button
							key={device}
							ref={state.devices.register(index)}
							type="button"
							role="tab"
							id={scopedDomId(PRODUCT_DOM_ID.PREVIEW_DEVICE_TAB, index)}
							aria-selected={state.devices.selected === index}
							aria-controls={PRODUCT_DOM_ID.PREVIEW_PANEL}
							tabIndex={state.devices.selected === index ? 0 : -1}
							className={styles.deviceTab}
							onClick={(): void => state.devices.select(index)}
						>
							{PRODUCT.DEVICE[device]}
						</button>
					),
				)}
			</div>
		</div>
	);
};
