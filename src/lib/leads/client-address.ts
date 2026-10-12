import "server-only";
import { A, O, type Option, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { logger } from "@/lib/logger";
import { HTTP_HEADER } from "@/shared/http";
import { isProductionRuntime, isTrustedProxy } from "./configuration";
import type { TLeadRuntime } from "./environment";
import { ELeadUnavailable, LEAD_OUTAGE } from "./errors";
import { LEAD_LOG_EVENT } from "./log-event";

export const LOCAL_CLIENT_ADDRESS = "local";

const FORWARDED_SEPARATOR = ",";

type TAddressSource = {
	cloudflare: boolean;
	trustedProxy: boolean;
};

const headerAddress = (request: Request, header: string): string =>
	S.trim(request.headers.get(header) ?? "");

const firstForwardedAddress = (request: Request): string =>
	pipe(
		O.fromNullable(request.headers.get(HTTP_HEADER.FORWARDED_FOR)),
		O.flatMap(
			(value: string): Option<string> =>
				A.head(S.split(value, FORWARDED_SEPARATOR)),
		),
		O.mapWithDefault<string, string>("", S.trim),
	);

export const trustedClientAddress = (
	request: Request,
	source: TAddressSource,
): string =>
	match(source)
		.with({ cloudflare: true }, (): string =>
			headerAddress(request, HTTP_HEADER.CF_CONNECTING_IP),
		)
		.with({ trustedProxy: true }, (): string => firstForwardedAddress(request))
		.otherwise((): string => "");

export const requireClientAddress = (
	request: Request,
	runtime: TLeadRuntime,
	requestId: string,
): string => {
	const address = trustedClientAddress(request, {
		cloudflare: runtime.cloudflare,
		trustedProxy: isTrustedProxy(),
	});
	if (S.isNotEmpty(address)) {
		return address;
	}
	if (!runtime.cloudflare && !isProductionRuntime()) {
		return LOCAL_CLIENT_ADDRESS;
	}
	logger.error(LEAD_LOG_EVENT.CLIENT_ADDRESS_MISSING, {
		requestId,
		cloudflare: runtime.cloudflare,
	});
	throw new ELeadUnavailable(LEAD_OUTAGE.CLIENT_ADDRESS);
};
