import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { listLicenses, type TMarketplaceLicense } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../_components/empty-state";
import { PageHeader } from "../_components/page-header";
import { requireAdminPage } from "../_utils/require-admin";
import styles from "../marketplace-admin.module.css";
import { LicenseCard } from "./_components/license-card";

const COMMERCE = MARKETPLACE_MESSAGE.ADMIN_COMMERCE;
const L = COMMERCE.LICENSES;

export const metadata: Metadata = { title: L.TITLE };

const LicensesPage: FC = async (): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const licenses = await listLicenses(db);
	return (
		<>
			<PageHeader
				eyebrow={COMMERCE.PAGE_TITLE}
				title={L.TITLE}
				description={L.DESCRIPTION}
			/>
			<p className={styles.notice}>{L.NOTICE}</p>
			{A.isEmpty(licenses) ? (
				<div className={styles.panel}>
					<EmptyState title={L.EMPTY_TITLE} description={L.EMPTY_DESCRIPTION} />
				</div>
			) : (
				<div className={styles.stack}>
					{A.map(
						licenses,
						(license: TMarketplaceLicense): ReactElement => (
							<LicenseCard key={license.tier} license={license} />
						),
					)}
				</div>
			)}
		</>
	);
};

export default LicensesPage;
