import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TAccountLicense } from "@/lib/marketplace/account/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import { StatusBadge } from "../../_components/status-badge";
import {
	ENTITLEMENT_KIND_LABEL,
	ENTITLEMENT_STATUS_COPY,
	LICENSE_TIER_LABEL,
} from "../../_utils/account-labels";
import styles from "../sections.module.css";
import { CopyKeyButton } from "./copy-key-button";

export type TLicenseCardProps = {
	license: TAccountLicense;
};

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;

export const LicenseCard: FC<TLicenseCardProps> = (props): ReactElement => {
	const license = props.license;
	return (
		<article className={styles.card}>
			<div className={styles.cardTop}>
				<div className={styles.licenseHeading}>
					<span className={styles.tier}>
						{LIBRARY.LICENSE_TIER(LICENSE_TIER_LABEL[license.tier])}
					</span>
					<h2 className={styles.licenseName}>
						<Link href={marketplaceProductPath(license.productSlug)}>
							{license.productName}
						</Link>
					</h2>
					<span className={styles.orderMeta}>
						{ENTITLEMENT_KIND_LABEL[license.kind]}
						<span aria-hidden="true" className={styles.dot} />
						{LIBRARY.LICENSE_ORDER(license.orderNumber)}
					</span>
				</div>
				<StatusBadge status={ENTITLEMENT_STATUS_COPY[license.status]} />
			</div>
			<div className={styles.keyBox}>
				<span className={styles.keyLabel}>{LIBRARY.LICENSE_KEY}</span>
				<code className={styles.key}>{license.licenseKey}</code>
				<CopyKeyButton
					licenseKey={license.licenseKey}
					productName={license.productName}
				/>
			</div>
			<p className={styles.licenseSummary}>
				<strong>{license.name}</strong> {license.summary}
			</p>
			<details className={styles.terms}>
				<summary>{LIBRARY.LICENSE_TERMS}</summary>
				<div className={styles.termsBody}>{license.terms}</div>
			</details>
		</article>
	);
};
