import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import {
	listAccountLicenses,
	type TAccountLicense,
} from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ACCOUNT_SECTION } from "@/shared/marketplace-routes";
import { EmptyState } from "../../_components/empty-state";
import { PageHeader } from "../../_components/page-header";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import { LicenseCard } from "../_components/license-card";
import styles from "../sections.module.css";

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_LICENSES,
);

const LicensesPage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.LICENSES,
	);
	const licenses = await listAccountLicenses(
		await marketplaceDatabase(),
		session.customer.id,
	);
	return (
		<>
			<PageHeader
				eyebrow={LIBRARY.LICENSES_EYEBROW}
				title={LIBRARY.LICENSES_TITLE}
				description={LIBRARY.LICENSES_DESCRIPTION}
			/>
			{A.isEmpty(licenses) ? (
				<EmptyState
					title={LIBRARY.LICENSES_EMPTY_TITLE}
					body={LIBRARY.LICENSES_EMPTY_BODY}
				/>
			) : (
				<div className={styles.cardStack}>
					{A.map(
						licenses,
						(license: TAccountLicense): ReactElement => (
							<LicenseCard key={license.entitlementId} license={license} />
						),
					)}
				</div>
			)}
		</>
	);
};

export default LicensesPage;
