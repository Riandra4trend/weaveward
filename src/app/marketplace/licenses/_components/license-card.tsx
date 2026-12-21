import { MARKETPLACE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TLicenseView } from "../_utils/license-view";
import styles from "../licenses.module.css";

type TLicenseCardProps = {
	license: TLicenseView;
};

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

export const LicenseCard: FC<TLicenseCardProps> = (props): ReactElement => (
	<article
		id={props.license.anchor}
		className={styles.card}
		aria-labelledby={`${props.license.anchor}-name`}
	>
		<header className={styles.cardHeader}>
			<h3 id={`${props.license.anchor}-name`}>{props.license.name}</h3>
			<p className={styles.multiplier}>{props.license.multiplier}</p>
		</header>
		<p className={styles.summary}>{props.license.summary}</p>
		<div className={styles.terms}>
			<h4>{LICENSES.TERMS_HEADING}</h4>
			{A.mapWithIndex(
				props.license.paragraphs,
				(index: number, paragraph: string): ReactElement => (
					<p key={`${props.license.anchor}-${index}`}>{paragraph}</p>
				),
			)}
		</div>
	</article>
);
