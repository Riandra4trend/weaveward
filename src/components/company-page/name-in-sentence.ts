import { A, pipe, S } from "@mobily/ts-belt";

const WORD_SEPARATOR = " ";

const isAcronym = (word: string): boolean => word === S.toUpperCase(word);

export const nameInSentence = (name: string): string =>
	pipe(
		S.split(name, WORD_SEPARATOR),
		A.map((word: string): string =>
			isAcronym(word) ? word : S.toLowerCase(word),
		),
		A.join(WORD_SEPARATOR),
	);
