import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import {
	listAccountReleases,
	type TAccountRelease,
} from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { formatMarketplaceDate } from "@/lib/marketplace/email/format";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
	marketplaceProductPath,
} from "@/shared/marketplace-routes";
import { EmptyState } from "../../_components/empty-state";
import { PageHeader } from "../../_components/page-header";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import styles from "../sections.module.css";

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_UPDATES,
);

const UpdatesPage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.UPDATES,
	);
	const releases = await listAccountReleases(
		await marketplaceDatabase(),
		session.customer.id,
	);
	return (
		<>
			<PageHeader
				eyebrow={LIBRARY.UPDATES_EYEBROW}
				title={LIBRARY.UPDATES_TITLE}
				description={LIBRARY.UPDATES_DESCRIPTION}
			/>
			{A.isEmpty(releases) ? (
				<EmptyState
					title={LIBRARY.UPDATES_EMPTY_TITLE}
					body={LIBRARY.UPDATES_EMPTY_BODY}
				/>
			) : (
				<ol className={styles.releases}>
					{A.map(
						releases,
						(release: TAccountRelease): ReactElement => (
							<li key={release.id} className={styles.release}>
								<div className={styles.releaseMeta}>
									<span className={styles.version}>
										{LIBRARY.UPDATES_VERSION(release.version)}
									</span>
									<time dateTime={new Date(release.releasedAt).toISOString()}>
										{formatMarketplaceDate(release.releasedAt)}
									</time>
								</div>
								<div className={styles.releaseBody}>
									<h2 className={styles.releaseName}>
										<Link href={marketplaceProductPath(release.productSlug)}>
											{release.productName}
										</Link>
									</h2>
									<p className={styles.releaseNotes}>{release.notes}</p>
									<Link
										href={marketplaceAccountPath(
											MARKETPLACE_ACCOUNT_SECTION.PURCHASES,
										)}
										className={styles.panelLink}
									>
										{LIBRARY.UPDATES_GET_FILES}
									</Link>
								</div>
							</li>
						),
					)}
				</ol>
			)}
		</>
	);
};

export default UpdatesPage;
