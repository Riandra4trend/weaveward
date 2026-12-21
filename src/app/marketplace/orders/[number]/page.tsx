import { G } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { getCurrentCustomer } from "@/lib/marketplace/auth/current-customer";
import { findViewableOrder } from "@/lib/marketplace/checkout/runtime";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { marketplaceEnvironment } from "@/lib/marketplace/environment";
import {
	midtransConfigFrom,
	snapClientConfig,
} from "@/lib/marketplace/payments/config";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ORDER_PARAM } from "@/shared/marketplace-routes";
import { OrderDetail } from "./_components/order-detail";
import { OrderLocked } from "./_components/order-locked";
import styles from "./order.module.css";

type TOrderParams = {
	number: string;
};

type TOrderPageProps = {
	params: Promise<TOrderParams>;
	searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;

export const generateMetadata = async (
	props: TOrderPageProps,
): Promise<Metadata> => ({
	title: RECEIPT.META_TITLE((await props.params).number),
	robots: { index: false, follow: false },
});

const OrderPage: FC<TOrderPageProps> = async (props): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	const access = (await props.searchParams)[MARKETPLACE_ORDER_PARAM.ACCESS];
	const accessToken = G.isString(access) ? access : null;
	const session = await getCurrentCustomer();
	const order = await findViewableOrder(
		await marketplaceDatabase(),
		params.number,
		{ customerId: session?.customer.id ?? null, accessToken },
		Date.now(),
	);
	return (
		<section className={styles.page}>
			<div className="container">
				{order ? (
					<OrderDetail
						initial={order}
						accessToken={accessToken}
						snap={snapClientConfig(
							midtransConfigFrom(marketplaceEnvironment().env),
						)}
					/>
				) : (
					<OrderLocked signedIn={session !== null} />
				)}
			</div>
		</section>
	);
};

export default OrderPage;
