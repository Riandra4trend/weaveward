export const INPUT_TYPE = {
	TEXT: "text",
	NUMBER: "number",
	URL: "url",
	CHECKBOX: "checkbox",
	RADIO: "radio",
	COLOR: "color",
	SEARCH: "search",
} as const;

export const INPUT_MODE = {
	TEXT: "text",
	NUMERIC: "numeric",
	URL: "url",
} as const;

export type TInputMode = (typeof INPUT_MODE)[keyof typeof INPUT_MODE];
