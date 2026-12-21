"use client";

import { useCallback, useEffect, useState } from "react";
import type { TOrderView } from "@/lib/marketplace/checkout/order-view";
import type { TOrderSyncResult } from "@/lib/marketplace/checkout/sync-order";
import { ORDER_STATUS } from "@/lib/marketplace/constants/order";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	marketplaceOrderApiPath,
	marketplaceOrderSyncApiPath,
	withOrderAccess,
} from "@/shared/marketplace-routes";
import {
	getJson,
	postJson,
	type TApiResult,
} from "../../../cart/_utils/post-json";

export type TOrderStatusState = {
	order: TOrderView;
	checking: boolean;
	syncFailed: boolean;
	refresh: () => void;
};

type TOrderBody = {
	order: TOrderView;
};

const POLL_INTERVAL_MS = 5000;
const POLL_LIMIT = 120;
const SYNC_EVERY_POLLS = 6;

export const useOrderStatus = (
	initial: TOrderView,
	accessToken: string | null,
): TOrderStatusState => {
	const [order, setOrder] = useState<TOrderView>(initial);
	const [checking, setChecking] = useState<boolean>(false);
	const [syncFailed, setSyncFailed] = useState<boolean>(false);
	const syncPath = withOrderAccess(
		marketplaceOrderSyncApiPath(initial.orderNumber),
		accessToken,
	);
	const statusPath = withOrderAccess(
		marketplaceOrderApiPath(initial.orderNumber),
		accessToken,
	);
	const refresh = useCallback((): void => {
		setChecking(true);
		void postJson<TOrderSyncResult>(
			syncPath,
			{},
			MARKETPLACE_MESSAGE.RECEIPT.SYNC_FAILED,
		).then((result: TApiResult<TOrderSyncResult>): void => {
			setChecking(false);
			setSyncFailed(!result.ok || !result.data.synced);
			if (result.ok) {
				setOrder(result.data.order);
			}
		});
	}, [syncPath]);
	useEffect((): void => {
		if (initial.status !== ORDER_STATUS.PAID) {
			refresh();
		}
	}, [initial.status, refresh]);
	const pending = order.status === ORDER_STATUS.PENDING;
	useEffect((): (() => void) | undefined => {
		if (!pending) {
			return undefined;
		}
		let polls = 0;
		const timer = setInterval((): void => {
			polls += 1;
			if (polls > POLL_LIMIT) {
				clearInterval(timer);
				return;
			}
			if (polls % SYNC_EVERY_POLLS === 0) {
				refresh();
				return;
			}
			void getJson<TOrderBody>(
				statusPath,
				MARKETPLACE_MESSAGE.RECEIPT.SYNC_FAILED,
			).then((result: TApiResult<TOrderBody>): void => {
				if (result.ok) {
					setOrder(result.data.order);
				}
			});
		}, POLL_INTERVAL_MS);
		return (): void => clearInterval(timer);
	}, [pending, statusPath, refresh]);
	return { order, checking, syncFailed, refresh };
};
