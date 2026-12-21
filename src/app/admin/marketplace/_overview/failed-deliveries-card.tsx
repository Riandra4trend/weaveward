import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { StatusPill } from "../_components/status-pill";
import { PILL_TONE } from "../_constants/tone";
import { formatNumber } from "../_utils/format";
import styles from "../marketplace-admin.module.css";
import { failedDeliveriesPath } from "./overview-links";
import { OVERVIEW_SECTION_ID } from "./section-ids";

type TFailedDeliveriesCardProps = {
	count: number;
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const FailedDeliveriesCard: FC<TFailedDeliveriesCardProps> = (
	props,
): ReactElement => {
	const failing = props.count > 0;
	return (
		<section
			className={styles.panel}
			aria-labelledby={OVERVIEW_SECTION_ID.FAILED}
		>
			<div className={styles.panelHead}>
				<h2 className={styles.panelTitle} id={OVERVIEW_SECTION_ID.FAILED}>
					{M.FAILED_TITLE}
				</h2>
				<StatusPill
					label={failing ? M.FAILED_ATTENTION : M.FAILED_CLEAR}
					tone={failing ? PILL_TONE.DANGER : PILL_TONE.SUCCESS}
				/>
			</div>
			<p className={styles.title}>{formatNumber(props.count)}</p>
			<p className={styles.panelLead}>
				{failing ? M.FAILED_LEAD_SOME : M.FAILED_LEAD_NONE}
			</p>
			<Link
				className={failing ? styles.buttonDanger : styles.buttonSecondary}
				href={failedDeliveriesPath()}
			>
				{M.FAILED_LINK}
			</Link>
		</section>
	);
};
