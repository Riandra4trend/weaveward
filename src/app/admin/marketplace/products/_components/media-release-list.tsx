"use client";

import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceRelease } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../../_components/empty-state";
import { fillTemplate, formatDate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TReleasesPanel } from "../_hooks/use-releases-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import local from "./media-panels.module.css";

type TMediaReleaseListProps = {
	items: TMarketplaceRelease[];
	releases: TReleasesPanel;
};

export const MediaReleaseList: FC<TMediaReleaseListProps> = (
	props,
): ReactElement =>
	A.isEmpty(props.items) ? (
		<EmptyState
			title={MEDIA_MESSAGE.RELEASES_EMPTY_TITLE}
			description={MEDIA_MESSAGE.RELEASES_EMPTY_DESCRIPTION}
		/>
	) : (
		<ol className={local.list} aria-label={MEDIA_MESSAGE.RELEASES_LIST}>
			{A.map(
				props.items,
				(release: TMarketplaceRelease): ReactElement => (
					<li key={release.id} className={local.release}>
						<div className={local.itemHead}>
							<div>
								<h3 className={local.itemTitle}>{release.version}</h3>
								<time
									className={styles.muted}
									dateTime={new Date(release.releasedAt).toISOString()}
								>
									{formatDate(release.releasedAt)}
								</time>
							</div>
							<button
								type="button"
								className={styles.buttonDanger}
								aria-label={fillTemplate(MEDIA_MESSAGE.DELETE_RELEASE, {
									version: release.version,
								})}
								onClick={(): void => props.releases.askDelete(release)}
							>
								{MARKETPLACE_MESSAGE.ADMIN.DELETE}
							</button>
						</div>
						<p
							className={S.isEmpty(release.notes) ? styles.muted : local.notes}
						>
							{S.isEmpty(release.notes)
								? MEDIA_MESSAGE.NO_NOTES
								: release.notes}
						</p>
					</li>
				),
			)}
		</ol>
	);
