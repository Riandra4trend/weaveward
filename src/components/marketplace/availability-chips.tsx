import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TPurchaseOption } from "@/lib/marketplace/constants/product";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "./marketplace-ui.module.css";
import { OPTION_CHIP_LABEL } from "./option-labels";

export type TAvailabilityChipsProps = {
	options: readonly TPurchaseOption[];
	onDark?: boolean;
};

export const AvailabilityChips: FC<TAvailabilityChipsProps> = (
	props,
): ReactElement => (
	<ul
		className={cn(styles.chips, props.onDark && styles.chipsOnDark)}
		aria-label={MARKETPLACE_MESSAGE.STOREFRONT.CHIPS_LABEL}
	>
		{A.map(
			props.options,
			(option: TPurchaseOption): ReactElement => (
				<li key={option} className={styles.chip}>
					{OPTION_CHIP_LABEL[option]}
				</li>
			),
		)}
	</ul>
);
