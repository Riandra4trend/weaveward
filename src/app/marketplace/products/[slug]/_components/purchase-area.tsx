"use client";

import type { FC, ReactElement } from "react";
import { usePurchase, type TPurchaseInput } from "../_hooks/use-purchase";
import { useScrolledPast } from "../_hooks/use-scrolled-past";
import { MobileBuyBar } from "./mobile-buy-bar";
import { PurchasePanel } from "./purchase-panel";

export type TPurchaseAreaProps = TPurchaseInput;

export const PurchaseArea: FC<TPurchaseAreaProps> = (props): ReactElement => {
	const purchase = usePurchase(props);
	const panel = useScrolledPast<HTMLElement>();
	return (
		<>
			<PurchasePanel purchase={purchase} panelRef={panel.target} />
			<MobileBuyBar purchase={purchase} visible={panel.past} />
		</>
	);
};
