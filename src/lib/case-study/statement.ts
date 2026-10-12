import { isText, plainText } from "@/lib/markdown/hast";
import { A, O, S } from "@mobily/ts-belt";
import type { Element } from "hast";
import type { TCaseStudyStatement } from "./types";

const FIRST_SENTENCE = /^([\s\S]*?[.!?])\s+(\S[\s\S]*)$/;

const FIRST_GROUP = 1;

const REST_GROUP = 2;

export const leadStatement = (
	paragraph: Element,
): TCaseStudyStatement | undefined => {
	const text = plainText(paragraph);
	if (!A.every(paragraph.children, isText) || S.isEmpty(text)) {
		return undefined;
	}
	return O.getWithDefault(
		O.map(
			S.match(text, FIRST_SENTENCE),
			(parts: readonly string[]): TCaseStudyStatement => ({
				first: parts[FIRST_GROUP],
				rest: parts[REST_GROUP],
			}),
		),
		{ first: text, rest: "" },
	);
};
