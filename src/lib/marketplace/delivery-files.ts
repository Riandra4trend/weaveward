import { A, G } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	DELIVERY_KIND,
	ENTITLEMENT_KIND,
	MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES,
	PURCHASE_OPTION,
	type TDeliveryKind,
	type TEntitlementKind,
	type TPurchaseOption,
} from "./constants";
import type { TMarketplaceProduct } from "./schema/product";

export type TDeliveryFile = {
	kind: TEntitlementKind;
	objectKey: string;
	size: number | null;
};

export type TEmailAttachmentPlan = {
	attach: boolean;
	count: number;
	bytes: number;
};

export type TProductFiles = Pick<
	TMarketplaceProduct,
	"designObjectKey" | "designFileSize" | "sourceObjectKey" | "sourceFileSize"
>;

export const entitlementKindsFor = (
	option: TPurchaseOption,
): readonly TEntitlementKind[] =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): readonly TEntitlementKind[] => [
			ENTITLEMENT_KIND.DESIGN,
		])
		.with(PURCHASE_OPTION.SOURCE, (): readonly TEntitlementKind[] => [
			ENTITLEMENT_KIND.SOURCE,
		])
		.with(PURCHASE_OPTION.BUNDLE, (): readonly TEntitlementKind[] => [
			ENTITLEMENT_KIND.DESIGN,
			ENTITLEMENT_KIND.SOURCE,
		])
		.exhaustive();

export const deliveryKindFor = (option: TPurchaseOption): TDeliveryKind =>
	match(option)
		.with(
			PURCHASE_OPTION.DESIGN,
			(): TDeliveryKind => DELIVERY_KIND.DESIGN_FILE,
		)
		.with(
			PURCHASE_OPTION.SOURCE,
			(): TDeliveryKind => DELIVERY_KIND.SOURCE_FILE,
		)
		.with(PURCHASE_OPTION.BUNDLE, (): TDeliveryKind => DELIVERY_KIND.BUNDLE)
		.exhaustive();

export const productFile = (
	product: TProductFiles,
	kind: TEntitlementKind,
): TDeliveryFile | null =>
	match(kind)
		.with(ENTITLEMENT_KIND.DESIGN, (): TDeliveryFile | null =>
			product.designObjectKey === null
				? null
				: {
						kind,
						objectKey: product.designObjectKey,
						size: product.designFileSize,
					},
		)
		.with(ENTITLEMENT_KIND.SOURCE, (): TDeliveryFile | null =>
			product.sourceObjectKey === null
				? null
				: {
						kind,
						objectKey: product.sourceObjectKey,
						size: product.sourceFileSize,
					},
		)
		.exhaustive();

export const emailAttachmentPlan = (
	files: readonly TDeliveryFile[],
	limitBytes: number = MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES,
): TEmailAttachmentPlan => {
	const bytes = A.reduce(
		files,
		0,
		(total: number, file: TDeliveryFile): number => total + (file.size ?? 0),
	);
	const attach =
		A.isNotEmpty(files) &&
		A.every(files, (file: TDeliveryFile): boolean => G.isNumber(file.size)) &&
		bytes <= limitBytes;
	return attach
		? { attach, count: A.length(files), bytes }
		: { attach, count: 0, bytes: 0 };
};
