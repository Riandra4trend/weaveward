import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { listAccountPurchases } from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	MARKETPLACE_PATH,
} from "@/shared/marketplace-routes";
import { AccountNotice } from "../../_components/account-notice";
import { EmptyState } from "../../_components/empty-state";
import { PageHeader } from "../../_components/page-header";
import { ACCOUNT_DOM_ID } from "../../_constants/account-dom";
import { accountMetadata } from "../../_utils/account-metadata";
import {
	accountNotice,
	type TAccountSearchParams,
} from "../../_utils/account-notice";
import { requireAccountSession } from "../../_utils/account-session";
import { PurchaseSection } from "../_components/purchase-section";
import { groupPurchases } from "../_utils/purchase-state";

type TPurchasesPageProps = {
	searchParams: TAccountSearchParams;
};

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_PURCHASES,
);

const PurchasesPage: FC<TPurchasesPageProps> = async (
	props,
): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.PURCHASES,
	);
	const [purchases, notice] = await Promise.all([
		listAccountPurchases(await marketplaceDatabase(), session.customer.id),
		accountNotice(props.searchParams),
	]);
	const groups = groupPurchases(purchases);
	return (
		<>
			<PageHeader
				eyebrow={LIBRARY.PURCHASES_EYEBROW}
				title={LIBRARY.PURCHASES_TITLE}
				description={LIBRARY.PURCHASES_DESCRIPTION}
			/>
			{notice ? <AccountNotice notice={notice} /> : null}
			{A.isEmpty(purchases) ? (
				<EmptyState
					title={LIBRARY.PURCHASES_EMPTY_TITLE}
					body={LIBRARY.PURCHASES_EMPTY_BODY}
					action={{
						label: LIBRARY.PURCHASES_EMPTY_ACTION,
						href: MARKETPLACE_PATH.CATALOG,
					}}
				/>
			) : (
				<>
					<PurchaseSection
						id={ACCOUNT_DOM_ID.DESIGN_SECTION}
						title={LIBRARY.DESIGN_TITLE}
						description={LIBRARY.DESIGN_DESCRIPTION}
						howToTitle={LIBRARY.DESIGN_HOWTO_TITLE}
						howToSteps={[
							LIBRARY.DESIGN_HOWTO_STEP_DRAFTS,
							LIBRARY.DESIGN_HOWTO_STEP_DRAG,
						]}
						empty={LIBRARY.DESIGN_EMPTY}
						purchases={groups.design}
					/>
					<PurchaseSection
						id={ACCOUNT_DOM_ID.SOURCE_SECTION}
						title={LIBRARY.SOURCE_TITLE}
						description={LIBRARY.SOURCE_DESCRIPTION}
						howToTitle={LIBRARY.SOURCE_HOWTO_TITLE}
						howToSteps={[
							LIBRARY.SOURCE_HOWTO_STEP_UNZIP,
							LIBRARY.SOURCE_HOWTO_STEP_README,
						]}
						empty={LIBRARY.SOURCE_EMPTY}
						purchases={groups.source}
					/>
				</>
			)}
		</>
	);
};

export default PurchasesPage;
