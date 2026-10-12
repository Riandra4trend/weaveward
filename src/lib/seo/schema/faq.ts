import { absoluteUrl } from "@/content/site";
import type { TFaq } from "@/content/types";
import { A } from "@mobily/ts-belt";
import {
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "./constants";
import { schemaId } from "./ids";

const faqQuestion = (faq: TFaq): TSchemaNode => ({
	"@type": SCHEMA_TYPE.QUESTION,
	name: faq.question,
	acceptedAnswer: { "@type": SCHEMA_TYPE.ANSWER, text: faq.answer },
});

export const faqPageNodes = (
	path: string,
	faqs: readonly TFaq[],
): readonly TSchemaNode[] =>
	A.isEmpty(faqs)
		? []
		: [
				{
					"@type": SCHEMA_TYPE.FAQ_PAGE,
					"@id": schemaId(path, SCHEMA_FRAGMENT.FAQ),
					url: absoluteUrl(path),
					mainEntity: A.map(faqs, faqQuestion),
				},
			];
