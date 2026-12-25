import type { FC, ReactElement } from "react";
import { MARKETPLACE_STORAGE_CAP } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatBytes } from "../_utils/format";
import styles from "../marketplace-admin.module.css";
import { OVERVIEW_SECTION_ID } from "./section-ids";

type TStorageCardProps = {
	storedBytes: number;
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const StorageCard: FC<TStorageCardProps> = (props): ReactElement => {
	const cap = formatBytes(MARKETPLACE_STORAGE_CAP.BYTES);
	return (
		<section
			className={styles.panel}
			aria-labelledby={OVERVIEW_SECTION_ID.STORAGE}
		>
			<div className={styles.panelHead}>
				<h2 className={styles.panelTitle} id={OVERVIEW_SECTION_ID.STORAGE}>
					{M.STORAGE_TITLE}
				</h2>
			</div>
			<p className={styles.title}>
				{fillTemplate(M.STORAGE_USED, {
					used: formatBytes(props.storedBytes),
					cap,
				})}
			</p>
			<p className={styles.panelLead}>
				{fillTemplate(M.STORAGE_LEAD, { cap })}
			</p>
		</section>
	);
};
