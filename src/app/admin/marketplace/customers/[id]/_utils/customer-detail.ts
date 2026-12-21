import { match } from "ts-pattern";
import type { TAdminEntitlement } from "@/lib/marketplace/admin";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import {
	canGrantForOrder,
	ENTITLEMENT_ACTION,
	type TEntitlementAction,
} from "@/lib/marketplace/admin/customer-access";
import {
	CUSTOMER_STATUS,
	ENTITLEMENT_STATUS,
	type TCustomerStatus,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { BUTTON_TONE, type TButtonTone } from "../../../_constants/tone";

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export type TStatusToggle = {
	next: TCustomerStatus;
	label: string;
	title: string;
	message: string;
	success: string;
	tone: TButtonTone;
	lead: string;
};

export type TStatusBody = {
	status: TCustomerStatus;
};

export type TEntitlementActionBody = {
	action: TEntitlementAction;
	reason: string;
};

export const customerPath = (id: string): string =>
	adminApiPath(ADMIN_API_SEGMENT.CUSTOMERS, id);

export const customerSessionsPath = (id: string): string =>
	adminApiPath(ADMIN_API_SEGMENT.CUSTOMERS, id, ADMIN_API_SEGMENT.SESSIONS);

export const customerEntitlementPath = (
	id: string,
	entitlementId: string,
): string =>
	adminApiPath(
		ADMIN_API_SEGMENT.CUSTOMERS,
		id,
		ADMIN_API_SEGMENT.ENTITLEMENTS,
		entitlementId,
	);

export const statusToggle = (status: TCustomerStatus): TStatusToggle =>
	match(status)
		.with(
			CUSTOMER_STATUS.ACTIVE,
			(): TStatusToggle => ({
				next: CUSTOMER_STATUS.DISABLED,
				label: M.DISABLE,
				title: M.DISABLE_TITLE,
				message: M.DISABLE_MESSAGE,
				success: M.DISABLE_DONE,
				tone: BUTTON_TONE.DANGER,
				lead: M.PERMISSIONS_ACTIVE_LEAD,
			}),
		)
		.with(
			CUSTOMER_STATUS.DISABLED,
			(): TStatusToggle => ({
				next: CUSTOMER_STATUS.ACTIVE,
				label: M.ENABLE,
				title: M.ENABLE_TITLE,
				message: M.ENABLE_MESSAGE,
				success: M.ENABLE_DONE,
				tone: BUTTON_TONE.PRIMARY,
				lead: M.PERMISSIONS_DISABLED_LEAD,
			}),
		)
		.exhaustive();

export const statusBody = (toggle: TStatusToggle): TStatusBody => ({
	status: toggle.next,
});

export const GRANT_BODY: TEntitlementActionBody = {
	action: ENTITLEMENT_ACTION.GRANT,
	reason: "",
};

export const REVOKE_BODY: Pick<TEntitlementActionBody, "action"> = {
	action: ENTITLEMENT_ACTION.REVOKE,
};

export const canGrant = (entitlement: TAdminEntitlement): boolean =>
	entitlement.status !== ENTITLEMENT_STATUS.GRANTED &&
	canGrantForOrder(entitlement.orderStatus);

export const canRevoke = (entitlement: TAdminEntitlement): boolean =>
	entitlement.status === ENTITLEMENT_STATUS.GRANTED;
