import { A } from "@mobily/ts-belt";

export const inSequence = <T,>(
	items: readonly T[],
	run: (item: T) => Promise<void>,
): Promise<void> =>
	A.reduce(
		items,
		Promise.resolve(),
		(chain: Promise<void>, item: T): Promise<void> =>
			chain.then((): Promise<void> => run(item)),
	);
