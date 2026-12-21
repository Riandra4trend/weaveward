"use client";

import { useRouter } from "next/navigation";
import { useId } from "react";
import type { TMarketplaceProduct } from "@/lib/marketplace";
import { adminUploadApiPath } from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES } from "@/lib/marketplace/constants";
import { REQUEST_METHOD } from "../../../_constants/request";
import {
	type TAdminAction,
	useAdminAction,
} from "../../_hooks/use-admin-action";
import { type TDialogControl, useDialog } from "../../_hooks/use-dialog";
import { fillTemplate, formatBytes } from "../../_utils/format";
import {
	designCard,
	sourceCard,
	type TAssetCardModel,
} from "../_utils/media-assets";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import {
	assetFileProblem,
	assetRemovePath,
	type TAssetUploadResponse,
} from "../_utils/media-files";
import { type TUploadControl, useFileUpload } from "./use-file-upload";

export type TAssetCardControl = {
	model: TAssetCardModel;
	upload: TUploadControl;
	removal: TAdminAction;
	dialog: TDialogControl;
	askRemove: () => void;
	confirmRemove: () => void;
};

export type TFilesPanel = {
	headingId: string;
	deliveryNote: string;
	cards: TAssetCardControl[];
};

const useAssetCard = (
	productId: string,
	model: TAssetCardModel,
): TAssetCardControl => {
	const router = useRouter();
	const removal = useAdminAction();
	const dialog = useDialog();
	const upload = useFileUpload<TAssetUploadResponse>({
		pathFor: (file: File): string =>
			adminUploadApiPath(productId, model.kind, file.name),
		problemOf: (file: File): string | null =>
			assetFileProblem(model.kind, file),
		onUploaded: (): void => {
			removal.reset();
			router.refresh();
		},
		success: MEDIA_MESSAGE.FILE_UPLOADED,
	});
	const remove = async (): Promise<void> => {
		const result = await removal.run<TAssetUploadResponse>({
			path: assetRemovePath(productId, model.kind),
			method: REQUEST_METHOD.DELETE,
			success: MEDIA_MESSAGE.FILE_REMOVED,
		});
		if (result !== null) {
			dialog.close();
		}
	};
	return {
		model,
		upload,
		removal,
		dialog,
		askRemove: (): void => {
			removal.reset();
			dialog.open();
		},
		confirmRemove: (): void => {
			void remove();
		},
	};
};

export const useFilesPanel = (product: TMarketplaceProduct): TFilesPanel => {
	const headingId = useId();
	const design = useAssetCard(product.id, designCard(product));
	const source = useAssetCard(product.id, sourceCard(product));
	return {
		headingId,
		deliveryNote: fillTemplate(MEDIA_MESSAGE.DELIVERY_NOTE, {
			limit: formatBytes(MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES),
		}),
		cards: [design, source],
	};
};
