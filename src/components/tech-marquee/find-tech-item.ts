import { A, D, O, type Option, pipe, S } from "@mobily/ts-belt";
import { TECH_ITEMS, type TTechItem } from "@/content/tech-stack";

type TIndexEntry = readonly [string, TTechItem];

const PART_SEPARATOR = /[+()]/;
const WORD_SEPARATOR = /[^a-z0-9]+/;
const EMPTY = "";

const presentText = (value: Option<string>): Option<string> =>
	O.filter(value, (text: string): boolean => !S.isEmpty(S.trim(text)));

const wordsOf = (text: string): readonly string[] =>
	A.filterMap(S.splitByRe(S.toLowerCase(text), WORD_SEPARATOR), presentText);

const keyOf = (text: string): string => A.join(wordsOf(text), EMPTY);

const longestPrefixesFirst = (part: string): readonly string[] => {
	const words = wordsOf(part);
	return A.map(
		A.reverse(A.range(1, A.length(words))),
		(count: number): string => A.join(A.take(words, count), EMPTY),
	);
};

const namesOf = (item: TTechItem): readonly string[] => [
	item.name,
	...(item.aliases ?? []),
];

const indexEntries = (item: TTechItem): readonly TIndexEntry[] =>
	A.map(namesOf(item), (name: string): TIndexEntry => [keyOf(name), item]);

const TECH_INDEX: Readonly<Record<string, TTechItem>> = D.fromPairs(
	A.flat(A.map(TECH_ITEMS, indexEntries)),
);

const lookUp = (key: string): Option<TTechItem> => D.get(TECH_INDEX, key);

export const findTechItem = (name: string): TTechItem | undefined =>
	pipe(
		A.filterMap(S.splitByRe(name, PART_SEPARATOR), presentText),
		A.map(longestPrefixesFirst),
		A.flat,
		A.filterMap(lookUp),
		A.head,
		O.toUndefined,
	);
