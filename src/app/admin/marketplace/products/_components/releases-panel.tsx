"use client";

import type { FC, ReactElement } from "react";
import type { TMarketplaceRelease } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import { ConfirmDialog } from "../../_components/confirm-dialog";
import { BUTTON_TONE } from "../../_constants/tone";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { useReleasesPanel } from "../_hooks/use-releases-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import { MediaReleaseForm } from "./media-release-form";
import { MediaReleaseList } from "./media-release-list";

type TReleasesPanelProps = {
	productId: string;
	releases: TMarketplaceRelease[];
};

export const ReleasesPanel: FC<TReleasesPanelProps> = (props): ReactElement => {
	const releases = useReleasesPanel(props.productId);
	const version = { version: releases.pending?.version ?? "" };
	return (
		<section className={styles.panel} aria-labelledby={releases.ids.heading}>
			<h2 id={releases.ids.heading} className={styles.panelTitle} tabIndex={-1}>
				{MEDIA_MESSAGE.RELEASES_TITLE}
			</h2>
			<p className={styles.panelLead}>{MEDIA_MESSAGE.RELEASES_LEAD}</p>
			<div className={styles.grid2}>
				<div className={styles.stack}>
					<MediaReleaseList items={props.releases} releases={releases} />
					<ActionFeedback error={null} success={releases.removal.success} />
				</div>
				<MediaReleaseForm releases={releases} />
			</div>
			<ConfirmDialog
				dialog={releases.dialog}
				title={fillTemplate(MEDIA_MESSAGE.DELETE_RELEASE_TITLE, version)}
				message={MEDIA_MESSAGE.DELETE_RELEASE_MESSAGE}
				confirmLabel={MARKETPLACE_MESSAGE.ADMIN.DELETE}
				tone={BUTTON_TONE.DANGER}
				busy={releases.removal.busy}
				onConfirm={releases.confirmDelete}
			>
				<ActionFeedback error={releases.removal.error} success={null} />
			</ConfirmDialog>
		</section>
	);
};
