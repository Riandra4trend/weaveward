import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { StatusPill } from "../../_components/status-pill";
import { PILL_TONE } from "../../_constants/tone";
import { optionLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import type { TPublishGuard, TReadinessRow } from "../_utils/readiness";
import local from "../products.module.css";

type TReadinessListProps = {
	guard: TPublishGuard;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const ReadinessList: FC<TReadinessListProps> = (props): ReactElement => (
	<div className={local.readiness}>
		<h3 className={styles.label}>{M.READINESS_TITLE}</h3>
		<ul className={local.readinessList}>
			{A.map(
				props.guard.rows,
				(row: TReadinessRow): ReactElement => (
					<li key={row.option} className={local.readinessRow}>
						<div className={styles.cardRow}>
							<strong>{optionLabel(row.option)}</strong>
							<StatusPill
								label={row.purchasable ? M.READY : M.BLOCKED}
								tone={row.purchasable ? PILL_TONE.SUCCESS : PILL_TONE.WARNING}
							/>
						</div>
						{row.sentence ? (
							<p className={styles.muted}>{row.sentence}</p>
						) : null}
					</li>
				),
			)}
		</ul>
		{props.guard.blocked ? null : (
			<p className={styles.success}>{M.PUBLISHABLE_NOTE}</p>
		)}
		<p className={styles.hint}>{M.READINESS_NOTE}</p>
	</div>
);
