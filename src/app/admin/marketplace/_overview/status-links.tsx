import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TStatusCount } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { StatusPill } from "../_components/status-pill";
import { fillTemplate, formatNumber } from "../_utils/format";
import { orderStatusLabel } from "../_utils/labels";
import { orderStatusTone } from "../_utils/status-tone";
import styles from "../marketplace-admin.module.css";
import { ordersByStatusPath } from "./overview-links";
import { OVERVIEW_SECTION_ID } from "./section-ids";

type TStatusLinksProps = {
	statuses: readonly TStatusCount[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const StatusLinks: FC<TStatusLinksProps> = (props): ReactElement => (
	<section
		className={styles.panel}
		aria-labelledby={OVERVIEW_SECTION_ID.STATUSES}
	>
		<h2 className={styles.panelTitle} id={OVERVIEW_SECTION_ID.STATUSES}>
			{M.STATUSES_TITLE}
		</h2>
		<p className={styles.panelLead}>{M.STATUSES_LEAD}</p>
		<div className={styles.actions}>
			{A.map(
				props.statuses,
				(entry: TStatusCount): ReactElement => (
					<Link
						key={entry.status}
						className={styles.buttonSecondary}
						href={ordersByStatusPath(entry.status)}
						aria-label={fillTemplate(M.STATUS_LINK, {
							status: orderStatusLabel(entry.status),
							count: formatNumber(entry.total),
						})}
					>
						<StatusPill
							label={orderStatusLabel(entry.status)}
							tone={orderStatusTone(entry.status)}
						/>
						<span>{formatNumber(entry.total)}</span>
					</Link>
				),
			)}
		</div>
	</section>
);
