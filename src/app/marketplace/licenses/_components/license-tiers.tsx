import { MARKETPLACE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TLicenseView } from "../_utils/license-view";
import styles from "../licenses.module.css";
import { LicenseCard } from "./license-card";

type TLicenseTiersProps = {
	licenses: readonly TLicenseView[];
};

const TIERS_HEADING_ID = "license-tiers-heading";

export const LicenseTiers: FC<TLicenseTiersProps> = (props): ReactElement => (
	<section className="section" aria-labelledby={TIERS_HEADING_ID}>
		<div className="container">
			<h2 id={TIERS_HEADING_ID} className="sr-only">
				{MARKETPLACE_MESSAGE.LICENSES.TIERS_LABEL}
			</h2>
			<ul className={styles.cards}>
				{A.map(
					props.licenses,
					(license: TLicenseView): ReactElement => (
						<li key={license.tier}>
							<LicenseCard license={license} />
						</li>
					),
				)}
			</ul>
		</div>
	</section>
);
