import { MARKETPLACE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	exampleNote,
	LICENSE_EXAMPLES,
	type TLicenseExample,
	type TLicenseView,
} from "../_utils/license-view";
import styles from "../licenses.module.css";
import { ComparisonRow } from "./comparison-row";

type TLicenseComparisonProps = {
	licenses: readonly TLicenseView[];
};

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

const COMPARE_ID = {
	HEADING: "license-compare-heading",
	CAPTION: "license-compare-caption",
	NOTE: "license-compare-note",
} as const;

export const LicenseComparison: FC<TLicenseComparisonProps> = (
	props,
): ReactElement => (
	<section
		className={`section ${styles.subtle}`}
		aria-labelledby={COMPARE_ID.HEADING}
	>
		<div className="container">
			<p className="eyebrow">{LICENSES.COMPARE_EYEBROW}</p>
			<h2 id={COMPARE_ID.HEADING}>{LICENSES.COMPARE_TITLE}</h2>
			<section
				className={styles.tableScroll}
				aria-labelledby={COMPARE_ID.CAPTION}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: a horizontally scrolling region must be focusable so keyboard users can scroll it
				tabIndex={0}
			>
				<table className={styles.table} aria-describedby={COMPARE_ID.NOTE}>
					<caption id={COMPARE_ID.CAPTION}>{LICENSES.COMPARE_CAPTION}</caption>
					<thead>
						<tr>
							<th scope="col">{LICENSES.COLUMN_TIER}</th>
							<th scope="col">{LICENSES.COLUMN_MULTIPLIER}</th>
							{A.map(
								LICENSE_EXAMPLES,
								(example: TLicenseExample): ReactElement => (
									<th scope="col" key={example.option}>
										{LICENSES.COLUMN_EXAMPLE(example.label)}
									</th>
								),
							)}
						</tr>
					</thead>
					<tbody>
						{A.map(
							props.licenses,
							(license: TLicenseView): ReactElement => (
								<ComparisonRow key={license.tier} license={license} />
							),
						)}
					</tbody>
				</table>
			</section>
			<p id={COMPARE_ID.NOTE} className={styles.note}>
				{exampleNote()}
			</p>
		</div>
	</section>
);
