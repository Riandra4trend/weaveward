import { A, type O } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import {
	ENTITLEMENT_KIND,
	MARKETPLACE_LOG_EVENT,
	type TEntitlementKind,
} from "../constants";
import { emailAttachmentPlan, type TDeliveryFile } from "../delivery-files";
import type { TEmailAttachment } from "../email/types";
import type { TMarketplaceFileStorage } from "../storage/types";

export type TNamedDeliveryFile = TDeliveryFile & { productSlug: string };

export type TLoadedAttachments = {
	attachments: TEmailAttachment[];
	bytes: number;
};

const CHUNK_BYTES = 0x8000;
const FILE_SUFFIX = {
	DESIGN: "-design.fig",
	SOURCE: "-source.zip",
} as const;
const NO_ATTACHMENTS: TLoadedAttachments = { attachments: [], bytes: 0 };

export const attachmentFilename = (
	productSlug: string,
	kind: TEntitlementKind,
): string =>
	`${productSlug}${kind === ENTITLEMENT_KIND.DESIGN ? FILE_SUFFIX.DESIGN : FILE_SUFFIX.SOURCE}`;

export const bytesToBase64 = (bytes: Uint8Array): string => {
	let binary = "";
	for (let offset = 0; offset < bytes.length; offset += CHUNK_BYTES) {
		binary += String.fromCharCode(
			...bytes.subarray(offset, offset + CHUNK_BYTES),
		);
	}
	return btoa(binary);
};

const loadOne = async (
	storage: TMarketplaceFileStorage,
	file: TNamedDeliveryFile,
): Promise<TEmailAttachment | null> => {
	const stored = await storage.get(file.objectKey);
	if (!stored) {
		return null;
	}
	const bytes = new Uint8Array(await new Response(stored.body).arrayBuffer());
	return {
		filename: attachmentFilename(file.productSlug, file.kind),
		content: bytesToBase64(bytes),
	};
};

export const loadAttachments = async (
	storage: TMarketplaceFileStorage | null,
	files: readonly TNamedDeliveryFile[],
): Promise<TLoadedAttachments> => {
	const plan = emailAttachmentPlan(files);
	if (!plan.attach || !storage) {
		return NO_ATTACHMENTS;
	}
	try {
		const loaded = await Promise.all(
			A.map(
				files,
				(file: TNamedDeliveryFile): Promise<TEmailAttachment | null> =>
					loadOne(storage, file),
			),
		);
		const attachments = A.filterMap(
			loaded,
			(value: TEmailAttachment | null): O.Option<TEmailAttachment> => value,
		);
		return A.length(attachments) === plan.count
			? { attachments: [...attachments], bytes: plan.bytes }
			: NO_ATTACHMENTS;
	} catch (error) {
		logger.warn(MARKETPLACE_LOG_EVENT.DELIVERY_FAILED, {
			reason: MARKETPLACE_LOG_EVENT.STORAGE_UNAVAILABLE,
			error,
		});
		return NO_ATTACHMENTS;
	}
};
