import {
	defaultSchema,
	type Options as TSanitizeOptions,
} from "rehype-sanitize";
import {
	CLASS_NAME_PROPERTY,
	CODE_LANGUAGE_CLASS,
	HTML_TAG,
} from "./constants";

export const SANITIZE_SCHEMA: TSanitizeOptions = {
	...defaultSchema,
	attributes: {
		...defaultSchema.attributes,
		[HTML_TAG.CODE]: [[CLASS_NAME_PROPERTY, CODE_LANGUAGE_CLASS]],
	},
};
