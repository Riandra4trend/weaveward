import "server-only";
import { A, D, G, pipe } from "@mobily/ts-belt";
import {
	getOrderById,
	type TMarketplaceDatabase,
	type TMarketplaceEmailLog,
	type TMarketplaceOrder,
} from "@/lib/marketplace";

export type TOrderNumbers = Record<string, string>;

export const emailOrderNumbers = async (
	db: TMarketplaceDatabase,
	emails: readonly TMarketplaceEmailLog[],
): Promise<TOrderNumbers> => {
	const ids = pipe(
		emails,
		A.filterMap(
			(email: TMarketplaceEmailLog): string | undefined =>
				email.orderId ?? undefined,
		),
		A.uniq,
	);
	const orders = await Promise.all(
		A.map(
			ids,
			(id: string): Promise<TMarketplaceOrder | null> => getOrderById(db, id),
		),
	);
	return pipe(
		orders,
		A.filter(G.isNotNullable),
		A.map((order: TMarketplaceOrder): readonly [string, string] => [
			order.id,
			order.orderNumber,
		]),
		D.fromPairs,
	);
};
