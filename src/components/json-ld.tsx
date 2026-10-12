import type { FC, ReactElement } from "react";

export type TJsonLdProps = {
	data: Record<string, unknown>;
};

const SCRIPT_OPEN = /</g;
const ESCAPED_OPEN = "\\u003c";

export const serializeJsonLd = (data: Record<string, unknown>): string =>
	JSON.stringify(data).replace(SCRIPT_OPEN, ESCAPED_OPEN);

export const JsonLd: FC<TJsonLdProps> = (props): ReactElement => (
	<script
		type="application/ld+json"
		// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized data with "<" escaped, as the Next.js JSON-LD guide recommends
		dangerouslySetInnerHTML={{ __html: serializeJsonLd(props.data) }}
	/>
);
