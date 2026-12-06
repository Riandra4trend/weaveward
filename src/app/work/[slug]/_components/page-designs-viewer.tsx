"use client";

import { DEVICES, type TDevice } from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	DEVICE_LABEL,
	DEVICE_TABS_ID,
	PAGE_SELECT_ID,
} from "../_constants/devices";
import {
	PAGE_DESIGN_PANEL_ID,
	PAGE_DESIGNS_SECTION_ID,
	tabId,
} from "../_constants/ids";
import { usePageDesigns } from "../_hooks/use-page-designs";
import type { TPageDesignView, TPageDesignViews } from "../_utils/page-designs";
import { DeviceFrame } from "./device-frame";
import { PageDesignDetails } from "./page-design-details";
import styles from "./page-designs.module.css";

export type TPageDesignsViewerProps = {
	designs: TPageDesignViews;
};

const HORIZONTAL = "horizontal";

export const PageDesignsViewer: FC<TPageDesignsViewerProps> = (
	props,
): ReactElement => {
	const state = usePageDesigns(props.designs);
	const pageTab = tabId(PAGE_DESIGNS_SECTION_ID, state.pages.selected);
	const deviceTab = tabId(DEVICE_TABS_ID, state.devices.selected);
	return (
		<div className={styles.viewer}>
			<div className={styles.controls}>
				<div
					role="tablist"
					aria-label={WORK_MESSAGE.PAGE_PICKER_LABEL}
					aria-orientation={HORIZONTAL}
					className={styles.pageTabs}
					onKeyDown={state.pages.onKeyDown}
				>
					{A.mapWithIndex(
						props.designs,
						(index: number, design: TPageDesignView): ReactElement => (
							<button
								key={design.path}
								ref={state.pages.register(index)}
								type="button"
								role="tab"
								id={tabId(PAGE_DESIGNS_SECTION_ID, index)}
								aria-selected={state.pages.selected === index}
								aria-controls={PAGE_DESIGN_PANEL_ID}
								tabIndex={state.pages.selected === index ? 0 : -1}
								className={styles.pageTab}
								onClick={(): void => state.pages.select(index)}
							>
								{design.page}
							</button>
						),
					)}
				</div>
				<div className={styles.pageSelect}>
					<label htmlFor={PAGE_SELECT_ID}>
						{WORK_MESSAGE.PAGE_SELECT_LABEL}
					</label>
					<select
						id={PAGE_SELECT_ID}
						value={state.pages.selected}
						onChange={state.selectPage}
					>
						{A.mapWithIndex(
							props.designs,
							(index: number, design: TPageDesignView): ReactElement => (
								<option key={design.path} value={index}>
									{design.page}
								</option>
							),
						)}
					</select>
				</div>
				<div
					role="tablist"
					aria-label={WORK_MESSAGE.DEVICE_TABS_LABEL}
					aria-orientation={HORIZONTAL}
					className={styles.deviceTabs}
					onKeyDown={state.devices.onKeyDown}
				>
					{A.mapWithIndex(
						DEVICES,
						(index: number, device: TDevice): ReactElement => (
							<button
								key={device}
								ref={state.devices.register(index)}
								type="button"
								role="tab"
								id={tabId(DEVICE_TABS_ID, index)}
								aria-selected={state.devices.selected === index}
								aria-controls={PAGE_DESIGN_PANEL_ID}
								tabIndex={state.devices.selected === index ? 0 : -1}
								className={styles.deviceTab}
								onClick={(): void => state.devices.select(index)}
							>
								{DEVICE_LABEL[device]}
							</button>
						),
					)}
				</div>
			</div>
			<div
				role="tabpanel"
				id={PAGE_DESIGN_PANEL_ID}
				aria-labelledby={`${pageTab} ${deviceTab}`}
				className={styles.panel}
			>
				<DeviceFrame
					device={state.device}
					address={state.design.address}
					capture={state.capture}
					alt={state.alt}
					viewportLabel={state.viewportLabel}
				/>
				<PageDesignDetails design={state.design} />
			</div>
		</div>
	);
};
