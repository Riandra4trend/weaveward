import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TAdminDelivery, TAdminPage } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../../_components/empty-state";
import { Pager } from "../../_components/pager";
import styles from "../../marketplace-admin.module.css";
import { DELIVERIES_SECTION_ID, DELIVERY_PARAM } from "../_constants/params";
import { DeliveriesTable } from "./deliveries-table";
import { DeliveryCards } from "./delivery-cards";
import { DeliveryFilters } from "./delivery-filters";

type TDeliveriesSectionProps = {
	basePath: string;
	params: Record<string, string>;
	deliveries: TAdminPage<TAdminDelivery>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;

export const DeliveriesSection: FC<TDeliveriesSectionProps> = (
	props,
): ReactElement => (
	<section
		className={styles.stack}
		aria-labelledby={DELIVERIES_SECTION_ID.DELIVERIES}
	>
		<div>
			<h2 className={styles.panelTitle} id={DELIVERIES_SECTION_ID.DELIVERIES}>
				{M.DELIVERIES_TITLE}
			</h2>
			<p className={styles.panelLead}>{M.DELIVERIES_LEAD}</p>
		</div>
		<DeliveryFilters action={props.basePath} params={props.params} />
		{A.isEmpty(props.deliveries.items) ? (
			<div className={styles.panel}>
				<EmptyState
					title={M.DELIVERIES_EMPTY_TITLE}
					description={M.DELIVERIES_EMPTY_DESCRIPTION}
				/>
			</div>
		) : (
			<>
				<DeliveriesTable items={props.deliveries.items} />
				<DeliveryCards items={props.deliveries.items} />
			</>
		)}
		<Pager
			basePath={props.basePath}
			params={props.params}
			page={props.deliveries.page}
			pageSize={props.deliveries.pageSize}
			total={props.deliveries.total}
			pageParam={DELIVERY_PARAM.PAGE}
		/>
	</section>
);
