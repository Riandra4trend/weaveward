"use client";

import type { TCaseStudyStatus } from "@/content/types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TWorkFilter } from "../_constants/filters";
import { FILTER_ALL } from "../_constants/filters";
import {
	type TWorkBrowserItem,
	useWorkFilters,
} from "../_hooks/use-work-filters";
import styles from "../work.module.css";

export type TWorkBrowserProps = {
	items: readonly TWorkBrowserItem[];
};

export const WorkBrowser: FC<TWorkBrowserProps> = (props): ReactElement => {
	const browser = useWorkFilters(props.items);
	return (
		<>
			<div className={styles.toolbar}>
				<fieldset
					className={styles.filters}
					aria-label={WORK_MESSAGE.FILTER_LABEL}
				>
					{A.map(
						browser.filters,
						(filter: TWorkFilter): ReactElement => (
							<button
								key={filter.value}
								type="button"
								className={styles.filter}
								aria-pressed={browser.service === filter.value}
								onClick={(): void => browser.selectService(filter.value)}
							>
								{filter.label}
							</button>
						),
					)}
				</fieldset>
				<label className={styles.selectLabel}>
					{WORK_MESSAGE.STATUS_LABEL}
					<select value={browser.status} onChange={browser.selectStatus}>
						<option value={FILTER_ALL}>{WORK_MESSAGE.STATUS_ALL}</option>
						{A.map(
							browser.statuses,
							(status: TCaseStudyStatus): ReactElement => (
								<option key={status} value={status}>
									{status}
								</option>
							),
						)}
					</select>
				</label>
			</div>
			<p className={styles.resultCount} aria-live="polite">
				{WORK_MESSAGE.RESULT_COUNT(
					A.length(browser.visible),
					A.length(props.items),
				)}
			</p>
			{A.isNotEmpty(browser.visible) ? (
				<div className="grid-2">
					{A.map(
						browser.visible,
						(item: TWorkBrowserItem): ReactElement => (
							<div key={item.slug}>{item.card}</div>
						),
					)}
				</div>
			) : (
				<div className={styles.empty}>
					<h2>{WORK_MESSAGE.EMPTY_TITLE}</h2>
					<p>{WORK_MESSAGE.EMPTY_BODY}</p>
					<button
						type="button"
						className="button button-secondary"
						onClick={browser.reset}
					>
						{WORK_MESSAGE.EMPTY_RESET}
					</button>
				</div>
			)}
		</>
	);
};
