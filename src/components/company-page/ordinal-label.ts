import { S } from "@mobily/ts-belt";

const ORDINAL_WIDTH = 2;
const ORDINAL_FILL = "0";

export const ordinalLabel = (index: number): string =>
	S.make(index + 1).padStart(ORDINAL_WIDTH, ORDINAL_FILL);
