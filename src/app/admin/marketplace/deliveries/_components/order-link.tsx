import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceOrderPath } from "@/shared/marketplace-routes";
import styles from "../../marketplace-admin.module.css";

type TOrderLinkProps = {
	orderNumber: string | null | undefined;
};

export const OrderLink: FC<TOrderLinkProps> = (props): ReactElement =>
	props.orderNumber ? (
		<Link
			className={`${styles.rowLink} ${styles.mono}`}
			href={adminMarketplaceOrderPath(props.orderNumber)}
		>
			{props.orderNumber}
		</Link>
	) : (
		<span className={styles.muted}>{MARKETPLACE_MESSAGE.ADMIN.NONE}</span>
	);
