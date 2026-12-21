"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import styles from "../../marketplace-admin.module.css";
import type { TReleasesPanel } from "../_hooks/use-releases-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";

type TMediaReleaseFormProps = {
	releases: TReleasesPanel;
};

export const MediaReleaseForm: FC<TMediaReleaseFormProps> = (
	props,
): ReactElement => {
	const releases = props.releases;
	const ids = releases.ids;
	const invalid = releases.versionError !== null;
	return (
		<form className={styles.fieldset} onSubmit={releases.submit} noValidate>
			<div className={styles.field}>
				<label htmlFor={ids.version} className={styles.label}>
					{MEDIA_MESSAGE.VERSION_LABEL}
				</label>
				<input
					id={ids.version}
					type="text"
					className={styles.input}
					value={releases.draft.version}
					required
					aria-invalid={invalid}
					aria-describedby={ids.versionHint}
					onChange={(event): void =>
						releases.edit({ version: event.target.value })
					}
				/>
				<p
					id={ids.versionHint}
					className={invalid ? styles.fieldError : styles.hint}
					role={invalid ? "alert" : undefined}
				>
					{releases.versionError ?? MEDIA_MESSAGE.VERSION_HINT}
				</p>
			</div>
			<div className={styles.field}>
				<label htmlFor={ids.notes} className={styles.label}>
					{MEDIA_MESSAGE.NOTES_LABEL}
				</label>
				<textarea
					id={ids.notes}
					className={styles.textarea}
					value={releases.draft.notes}
					aria-describedby={ids.notesHint}
					onChange={(event): void =>
						releases.edit({ notes: event.target.value })
					}
				/>
				<p id={ids.notesHint} className={styles.hint}>
					{MEDIA_MESSAGE.NOTES_HINT}
				</p>
			</div>
			<div className={styles.field}>
				<label htmlFor={ids.notify} className={styles.check}>
					<input
						id={ids.notify}
						type="checkbox"
						checked={releases.draft.notifyBuyers}
						aria-describedby={ids.notifyHint}
						onChange={(event): void =>
							releases.edit({ notifyBuyers: event.target.checked })
						}
					/>
					{MEDIA_MESSAGE.NOTIFY_LABEL}
				</label>
				<p id={ids.notifyHint} className={styles.hint}>
					{MEDIA_MESSAGE.NOTIFY_HINT}
				</p>
			</div>
			<div className={styles.actions}>
				<button
					type="submit"
					className={styles.button}
					disabled={releases.create.busy}
					aria-busy={releases.create.busy}
				>
					{releases.create.busy
						? MARKETPLACE_MESSAGE.ADMIN.SAVING
						: MEDIA_MESSAGE.ADD_RELEASE}
				</button>
			</div>
			<ActionFeedback
				error={releases.create.error}
				success={releases.createSuccess}
			/>
		</form>
	);
};
