import { A, D } from "@mobily/ts-belt";
import type { Header } from "next/dist/lib/load-custom-routes";
import { MIDTRANS_ORIGIN } from "../marketplace/constants/midtrans";

export type TResponseHeader = Header["headers"][number];

const CHALLENGES_ORIGIN = "https://challenges.cloudflare.com";

const SOURCE_SEPARATOR = " ";

const MIDTRANS_SOURCES = A.join(D.values(MIDTRANS_ORIGIN), SOURCE_SEPARATOR);

const CSP_DIRECTIVE = {
	DEFAULT_SRC: "default-src 'self'",
	SCRIPT_SRC: `script-src 'self' 'unsafe-inline' ${CHALLENGES_ORIGIN} ${MIDTRANS_SOURCES}`,
	STYLE_SRC: "style-src 'self' 'unsafe-inline'",
	IMG_SRC: `img-src 'self' data: blob: ${MIDTRANS_SOURCES}`,
	FONT_SRC: "font-src 'self'",
	CONNECT_SRC: `connect-src 'self' ${CHALLENGES_ORIGIN} ${MIDTRANS_SOURCES}`,
	FRAME_SRC: `frame-src ${CHALLENGES_ORIGIN} ${MIDTRANS_SOURCES}`,
	FRAME_ANCESTORS: "frame-ancestors 'none'",
	OBJECT_SRC: "object-src 'none'",
	BASE_URI: "base-uri 'self'",
	FORM_ACTION: "form-action 'self'",
} as const;

const DEVELOPMENT_SOURCE = {
	EVAL: " 'unsafe-eval'",
	SOCKETS: " ws: wss:",
} as const;

const CSP_SEPARATOR = "; ";

const SECURITY_HEADER = {
	CONTENT_SECURITY_POLICY: "Content-Security-Policy",
	CONTENT_TYPE_OPTIONS: "X-Content-Type-Options",
	REFERRER_POLICY: "Referrer-Policy",
	FRAME_OPTIONS: "X-Frame-Options",
	PERMISSIONS_POLICY: "Permissions-Policy",
	STRICT_TRANSPORT_SECURITY: "Strict-Transport-Security",
} as const;

const SECURITY_HEADER_VALUE = {
	NOSNIFF: "nosniff",
	REFERRER: "strict-origin-when-cross-origin",
	DENY: "DENY",
	PERMISSIONS: "camera=(), microphone=(), geolocation=()",
	HSTS: "max-age=31536000; includeSubDomains",
} as const;

export const contentSecurityPolicy = (production: boolean): string =>
	A.join(
		[
			CSP_DIRECTIVE.DEFAULT_SRC,
			`${CSP_DIRECTIVE.SCRIPT_SRC}${production ? "" : DEVELOPMENT_SOURCE.EVAL}`,
			CSP_DIRECTIVE.STYLE_SRC,
			CSP_DIRECTIVE.IMG_SRC,
			CSP_DIRECTIVE.FONT_SRC,
			`${CSP_DIRECTIVE.CONNECT_SRC}${production ? "" : DEVELOPMENT_SOURCE.SOCKETS}`,
			CSP_DIRECTIVE.FRAME_SRC,
			CSP_DIRECTIVE.FRAME_ANCESTORS,
			CSP_DIRECTIVE.OBJECT_SRC,
			CSP_DIRECTIVE.BASE_URI,
			CSP_DIRECTIVE.FORM_ACTION,
		],
		CSP_SEPARATOR,
	);

export const securityHeaders = (production: boolean): TResponseHeader[] => [
	{
		key: SECURITY_HEADER.CONTENT_SECURITY_POLICY,
		value: contentSecurityPolicy(production),
	},
	{
		key: SECURITY_HEADER.CONTENT_TYPE_OPTIONS,
		value: SECURITY_HEADER_VALUE.NOSNIFF,
	},
	{
		key: SECURITY_HEADER.REFERRER_POLICY,
		value: SECURITY_HEADER_VALUE.REFERRER,
	},
	{ key: SECURITY_HEADER.FRAME_OPTIONS, value: SECURITY_HEADER_VALUE.DENY },
	{
		key: SECURITY_HEADER.PERMISSIONS_POLICY,
		value: SECURITY_HEADER_VALUE.PERMISSIONS,
	},
	...(production
		? [
				{
					key: SECURITY_HEADER.STRICT_TRANSPORT_SECURITY,
					value: SECURITY_HEADER_VALUE.HSTS,
				},
			]
		: []),
];
