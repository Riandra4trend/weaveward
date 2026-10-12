import { A, D, S } from "@mobily/ts-belt";

export type TMessageValues = Record<string, string | number>;

const PLACEHOLDER_OPEN = "{";

const PLACEHOLDER_CLOSE = "}";

export const fillMessage = (template: string, values: TMessageValues): string =>
	A.reduce(D.toPairs(values), template, (message, [key, value]): string =>
		S.replaceAll(
			message,
			`${PLACEHOLDER_OPEN}${key}${PLACEHOLDER_CLOSE}`,
			String(value),
		),
	);
