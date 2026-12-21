import { MARKETPLACE_MESSAGE } from "@/messages";
import { anchorPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TLicenseView } from "../_utils/license-view";
import styles from "../licenses.module.css";

type TLicenseGuidanceProps = {
	licenses: readonly TLicenseView[];
};

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

const GUIDANCE_HEADING_ID = "license-guidance-heading";

export const LicenseGuidance: FC<TLicenseGuidanceProps> = (
	props,
): ReactElement => (
	<section className="section" aria-labelledby={GUIDANCE_HEADING_ID}>
		<div className={`container ${styles.guidance}`}>
			<div className={styles.guidanceIntro}>
				<p className="eyebrow">{LICENSES.GUIDANCE_EYEBROW}</p>
				<h2 id={GUIDANCE_HEADING_ID}>{LICENSES.GUIDANCE_TITLE}</h2>
				<p>{LICENSES.GUIDANCE_NOTE}</p>
			</div>
			<ul className={styles.guidanceList}>
				{A.map(
					props.licenses,
					(license: TLicenseView): ReactElement => (
						<li key={license.tier} className={styles.guidanceItem}>
							<p className={styles.useCase}>{license.useCase}</p>
							<p className={styles.guidanceTier}>
								<strong>{license.name}</strong>
								<span>{license.summary}</span>
							</p>
							<a className={styles.termsLink} href={anchorPath(license.anchor)}>
								{LICENSES.GUIDANCE_READ(license.name)}
							</a>
						</li>
					),
				)}
			</ul>
		</div>
	</section>
);
