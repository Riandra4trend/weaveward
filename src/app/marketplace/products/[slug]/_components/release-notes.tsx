import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TStorefrontRelease } from "@/lib/marketplace/storefront/types";
import { formatDate, isoDate } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "./details.module.css";

export type TReleaseNotesProps = {
	releases: readonly TStorefrontRelease[];
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const ReleaseNotes: FC<TReleaseNotesProps> = (props): ReactElement => (
	<div className={styles.block}>
		<h3 className={styles.blockTitle}>{PRODUCT.RELEASES_TITLE}</h3>
		<ol className={styles.releases}>
			{A.map(
				props.releases,
				(release: TStorefrontRelease): ReactElement => (
					<li
						key={`${release.version}-${release.releasedAt}`}
						className={styles.release}
					>
						<p className={styles.releaseHead}>
							<span className={styles.releaseVersion}>
								{PRODUCT.RELEASE_VERSION(release.version)}
							</span>
							<time dateTime={isoDate(release.releasedAt)}>
								{formatDate(release.releasedAt)}
							</time>
						</p>
						{release.notes && (
							<p className={styles.releaseNotes}>{release.notes}</p>
						)}
					</li>
				),
			)}
		</ol>
	</div>
);
