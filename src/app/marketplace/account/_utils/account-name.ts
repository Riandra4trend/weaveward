import { A, O, pipe, S } from "@mobily/ts-belt";

const WORD_SEPARATOR = " ";
const EMPTY = "";

export const nameInitial = (name: string): string =>
	pipe(
		S.split(S.trim(name), EMPTY),
		A.head,
		O.map(S.toUpperCase),
		O.getWithDefault<string>(EMPTY),
	);

export const firstName = (name: string): string =>
	pipe(
		S.split(S.trim(name), WORD_SEPARATOR),
		A.head,
		O.getWithDefault<string>(name),
	);
