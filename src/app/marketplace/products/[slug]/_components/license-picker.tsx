"use client";

import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { PRODUCT_DOM_ID, RADIO_NAME } from "../_constants/product";
import type { TPurchaseState } from "../_hooks/use-purchase";
import type { TLicenseChoice } from "../_utils/purchase";
import styles from "./purchase.module.css";

export type TLicensePickerProps = {
	purchase: TPurchaseState;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const LicensePicker: FC<TLicensePickerProps> = (props): ReactElement => (
	<fieldset
		className={styles.fieldset}
		aria-describedby={PRODUCT_DOM_ID.LICENSE_SUMMARY}
	>
		<legend className={styles.legend}>{PRODUCT.LICENSE_LEGEND}</legend>
		<div className={styles.tiers}>
			{A.map(
				props.purchase.licenseChoices,
				(choice: TLicenseChoice): ReactElement => (
					<label key={choice.license.tier} className={styles.tier}>
						<input
							type="radio"
							name={RADIO_NAME.LICENSE}
							value={choice.license.tier}
							className={styles.radio}
							checked={props.purchase.license?.tier === choice.license.tier}
							onChange={(): void =>
								props.purchase.selectTier(choice.license.tier)
							}
						/>
						<span className={styles.tierName}>{choice.license.name}</span>
						{choice.priceIdr !== null && (
							<span className={styles.tierPrice}>
								{formatIdr(choice.priceIdr)}
							</span>
						)}
					</label>
				),
			)}
		</div>
		<p id={PRODUCT_DOM_ID.LICENSE_SUMMARY} className={styles.tierSummary}>
			{props.purchase.license?.summary}
		</p>
		<Link href={MARKETPLACE_PATH.LICENSES} className={styles.licensesLink}>
			{PRODUCT.LICENSES_LINK}
		</Link>
	</fieldset>
);
