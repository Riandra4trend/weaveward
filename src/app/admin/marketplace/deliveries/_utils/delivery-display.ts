import { match } from "ts-pattern";
import {
	DELIVERY_CHANNEL,
	DELIVERY_STATUS,
	type TDeliveryChannel,
	type TDeliveryStatus,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const channelLabel = (channel: TDeliveryChannel): string =>
	match(channel)
		.with(DELIVERY_CHANNEL.EMAIL, (): string => SHELL.CHANNEL_EMAIL)
		.with(DELIVERY_CHANNEL.DOWNLOAD, (): string => SHELL.CHANNEL_DOWNLOAD)
		.exhaustive();

export const canRetryDelivery = (status: TDeliveryStatus): boolean =>
	match(status)
		.with(
			DELIVERY_STATUS.FAILED,
			DELIVERY_STATUS.MANUAL,
			DELIVERY_STATUS.PENDING,
			(): boolean => true,
		)
		.with(DELIVERY_STATUS.SENT, DELIVERY_STATUS.SKIPPED, (): boolean => false)
		.exhaustive();

export const deliveryRetryPath = (id: string): string =>
	adminApiPath(ADMIN_API_SEGMENT.DELIVERIES, id, ADMIN_API_SEGMENT.RETRY);
