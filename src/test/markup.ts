import { A } from "@mobily/ts-belt";

export const captures = (markup: string, pattern: RegExp): readonly string[] =>
	A.map(
		[...markup.matchAll(pattern)],
		(found: RegExpExecArray): string => found[1],
	);
