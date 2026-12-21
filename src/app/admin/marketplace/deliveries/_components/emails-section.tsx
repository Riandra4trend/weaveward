import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceEmailLog } from "@/lib/marketplace";
import type { TAdminPage } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../../_components/empty-state";
import { Pager } from "../../_components/pager";
import styles from "../../marketplace-admin.module.css";
import { DELIVERIES_SECTION_ID, EMAIL_PARAM } from "../_constants/params";
import type { TOrderNumbers } from "../_utils/email-order-numbers";
import { EmailCards } from "./email-cards";
import { EmailFilters } from "./email-filters";
import { EmailsTable } from "./emails-table";

type TEmailsSectionProps = {
	basePath: string;
	params: Record<string, string>;
	emails: TAdminPage<TMarketplaceEmailLog>;
	orderNumbers: TOrderNumbers;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;

export const EmailsSection: FC<TEmailsSectionProps> = (props): ReactElement => (
	<section
		className={styles.stack}
		aria-labelledby={DELIVERIES_SECTION_ID.EMAILS}
	>
		<div>
			<h2 className={styles.panelTitle} id={DELIVERIES_SECTION_ID.EMAILS}>
				{M.EMAILS_TITLE}
			</h2>
			<p className={styles.panelLead}>{M.EMAILS_LEAD}</p>
		</div>
		<EmailFilters action={props.basePath} params={props.params} />
		{A.isEmpty(props.emails.items) ? (
			<div className={styles.panel}>
				<EmptyState
					title={M.EMAILS_EMPTY_TITLE}
					description={M.EMAILS_EMPTY_DESCRIPTION}
				/>
			</div>
		) : (
			<>
				<EmailsTable
					items={props.emails.items}
					orderNumbers={props.orderNumbers}
				/>
				<EmailCards
					items={props.emails.items}
					orderNumbers={props.orderNumbers}
				/>
			</>
		)}
		<Pager
			basePath={props.basePath}
			params={props.params}
			page={props.emails.page}
			pageSize={props.emails.pageSize}
			total={props.emails.total}
			pageParam={EMAIL_PARAM.PAGE}
		/>
	</section>
);
