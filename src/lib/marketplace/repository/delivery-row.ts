import type {
	TDeliveryChannel,
	TDeliveryKind,
	TDeliveryStatus,
} from "../constants";
import type { TMarketplaceDelivery } from "../schema/fulfilment";

export type TDeliveryRow = {
	id: string;
	entitlement_id: string | null;
	order_id: string | null;
	channel: TDeliveryChannel;
	kind: TDeliveryKind;
	status: TDeliveryStatus;
	attempts: number;
	last_error: string | null;
	last_attempt_at: number | null;
	completed_at: number | null;
	created_at: number;
	updated_at: number;
};

export const toDelivery = (row: TDeliveryRow): TMarketplaceDelivery => ({
	id: row.id,
	entitlementId: row.entitlement_id,
	orderId: row.order_id,
	channel: row.channel,
	kind: row.kind,
	status: row.status,
	attempts: row.attempts,
	lastError: row.last_error,
	lastAttemptAt: row.last_attempt_at,
	completedAt: row.completed_at,
	createdAt: row.created_at,
	updatedAt: row.updated_at,
});
