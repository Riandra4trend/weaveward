"use client";

import { S } from "@mobily/ts-belt";
import { type FormEvent, useId, useState } from "react";
import type { TMarketplaceRelease } from "@/lib/marketplace";
import type { TAdminReleaseResult } from "@/lib/marketplace/admin";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { REQUEST_METHOD } from "../../../_constants/request";
import {
	type TAdminAction,
	useAdminAction,
} from "../../_hooks/use-admin-action";
import { type TDialogControl, useDialog } from "../../_hooks/use-dialog";
import { fillTemplate } from "../../_utils/format";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import { focusSoon } from "../_utils/media-image";

export type TReleaseDraft = {
	version: string;
	notes: string;
	notifyBuyers: boolean;
};

export type TReleaseFieldIds = {
	heading: string;
	version: string;
	versionHint: string;
	notes: string;
	notesHint: string;
	notify: string;
	notifyHint: string;
};

export type TReleasesPanel = {
	ids: TReleaseFieldIds;
	draft: TReleaseDraft;
	versionError: string | null;
	create: TAdminAction;
	createSuccess: string | null;
	removal: TAdminAction;
	dialog: TDialogControl;
	pending: TMarketplaceRelease | null;
	edit: (patch: Partial<TReleaseDraft>) => void;
	submit: (event: FormEvent<HTMLFormElement>) => void;
	askDelete: (release: TMarketplaceRelease) => void;
	confirmDelete: () => void;
};

const EMPTY_DRAFT: TReleaseDraft = {
	version: "",
	notes: "",
	notifyBuyers: false,
};

export const useReleasesPanel = (productId: string): TReleasesPanel => {
	const ids: TReleaseFieldIds = {
		heading: useId(),
		version: useId(),
		versionHint: useId(),
		notes: useId(),
		notesHint: useId(),
		notify: useId(),
		notifyHint: useId(),
	};
	const create = useAdminAction();
	const removal = useAdminAction();
	const dialog = useDialog();
	const [draft, setDraft] = useState<TReleaseDraft>(EMPTY_DRAFT);
	const [versionError, setVersionError] = useState<string | null>(null);
	const [notified, setNotified] = useState<number | null>(null);
	const [pending, setPending] = useState<TMarketplaceRelease | null>(null);
	const releasesPath = adminApiPath(
		ADMIN_API_SEGMENT.PRODUCTS,
		productId,
		ADMIN_API_SEGMENT.RELEASES,
	);

	const publish = async (): Promise<void> => {
		if (S.isEmpty(S.trim(draft.version))) {
			setVersionError(MEDIA_MESSAGE.VERSION_REQUIRED);
			focusSoon(ids.version);
			return;
		}
		setVersionError(null);
		const result = await create.run<TAdminReleaseResult>({
			path: releasesPath,
			method: REQUEST_METHOD.POST,
			body: draft,
			success: MEDIA_MESSAGE.RELEASE_SAVED,
		});
		if (result !== null) {
			setNotified(draft.notifyBuyers ? result.notified : null);
			setDraft(EMPTY_DRAFT);
		}
	};
	const remove = async (): Promise<void> => {
		if (pending === null) {
			return;
		}
		const result = await removal.run({
			path: adminApiPath(
				ADMIN_API_SEGMENT.PRODUCTS,
				productId,
				ADMIN_API_SEGMENT.RELEASES,
				pending.id,
			),
			method: REQUEST_METHOD.DELETE,
			success: MEDIA_MESSAGE.RELEASE_DELETED,
		});
		if (result !== null) {
			dialog.close();
			focusSoon(ids.heading);
		}
	};

	return {
		ids,
		draft,
		versionError,
		create,
		createSuccess:
			create.success !== null && notified !== null
				? fillTemplate(MEDIA_MESSAGE.RELEASE_NOTIFIED, { count: notified })
				: create.success,
		removal,
		dialog,
		pending,
		edit: (patch: Partial<TReleaseDraft>): void =>
			setDraft(
				(current: TReleaseDraft): TReleaseDraft => ({ ...current, ...patch }),
			),
		submit: (event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			void publish();
		},
		askDelete: (release: TMarketplaceRelease): void => {
			removal.reset();
			setPending(release);
			dialog.open();
		},
		confirmDelete: (): void => {
			void remove();
		},
	};
};
