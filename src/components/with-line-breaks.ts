const ESCAPED_NEWLINE = "\\n";
const NEWLINE = "\n";

export const withLineBreaks = (text: string): string =>
	text.replaceAll(ESCAPED_NEWLINE, NEWLINE);
