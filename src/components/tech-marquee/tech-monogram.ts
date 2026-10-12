import { A, O, pipe, S } from "@mobily/ts-belt";

const CAPITALS = /[A-Z]/g;
const MONOGRAM_LENGTH = 2;
const EMPTY = "";

const firstLetter = (name: string): string =>
	S.toUpperCase(S.slice(S.trim(name), 0, 1));

export const techMonogram = (name: string): string =>
	pipe(
		S.match(name, CAPITALS),
		O.mapWithDefault(firstLetter(name), (capitals: readonly string[]): string =>
			A.join(A.take(capitals, MONOGRAM_LENGTH), EMPTY),
		),
	);
