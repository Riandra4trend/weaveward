import { A } from "@mobily/ts-belt";
import {
	EAppError,
	ERROR_CODE,
	type TAppErrorOptions,
	type TErrorFields,
} from "@/lib/http";
import { LEAD_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { LEAD_RATE_LIMIT } from "./contract";
import type { TLeadSetting } from "./environment";

export const LEAD_REJECTION = {
	FORBIDDEN_ORIGIN: "forbidden_origin",
	UNSUPPORTED_FORMAT: "unsupported_format",
	TOO_LARGE: "too_large",
	EMPTY: "empty",
	UNREADABLE: "unreadable",
	HONEYPOT: "honeypot",
	INVALID_FIELDS: "invalid_fields",
	SECURITY_CHECK: "security_check",
	RATE_LIMITED: "rate_limited",
} as const;

export type TLeadRejection =
	(typeof LEAD_REJECTION)[keyof typeof LEAD_REJECTION];

export const LEAD_OUTAGE = {
	CONFIGURATION: "configuration",
	CLIENT_ADDRESS: "client_address",
	STORAGE: "storage",
} as const;

export type TLeadOutage = (typeof LEAD_OUTAGE)[keyof typeof LEAD_OUTAGE];

export const LEAD_ERROR_NAME = {
	REJECTED: "ELeadRejected",
	UNAVAILABLE: "ELeadUnavailable",
	CONFIGURATION_INVALID: "ELeadConfigurationInvalid",
	STORAGE_CORRUPT: "ELeadStorageCorrupt",
	EMAIL_REJECTED: "ELeadEmailRejected",
} as const;

type TLeadErrorShape = Pick<
	TAppErrorOptions,
	"code" | "status" | "message" | "headers"
>;

export type TLeadRejectionDetails = {
	fields?: TErrorFields;
	cause?: unknown;
};

const BAD_REQUEST = {
	code: ERROR_CODE.BAD_REQUEST,
	status: HTTP_STATUS.BAD_REQUEST,
} as const;

const INVALID = {
	code: ERROR_CODE.VALIDATION_FAILED,
	status: HTTP_STATUS.BAD_REQUEST,
} as const;

const REJECTION_SHAPE: Record<TLeadRejection, TLeadErrorShape> = {
	[LEAD_REJECTION.FORBIDDEN_ORIGIN]: {
		code: ERROR_CODE.FORBIDDEN_ORIGIN,
		status: HTTP_STATUS.FORBIDDEN,
		message: LEAD_MESSAGE.FORBIDDEN_ORIGIN,
	},
	[LEAD_REJECTION.UNSUPPORTED_FORMAT]: {
		code: ERROR_CODE.UNSUPPORTED_MEDIA_TYPE,
		status: HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE,
		message: LEAD_MESSAGE.UNSUPPORTED_FORMAT,
	},
	[LEAD_REJECTION.TOO_LARGE]: {
		code: ERROR_CODE.PAYLOAD_TOO_LARGE,
		status: HTTP_STATUS.PAYLOAD_TOO_LARGE,
		message: LEAD_MESSAGE.TOO_LARGE,
	},
	[LEAD_REJECTION.EMPTY]: { ...BAD_REQUEST, message: LEAD_MESSAGE.EMPTY },
	[LEAD_REJECTION.UNREADABLE]: {
		...BAD_REQUEST,
		message: LEAD_MESSAGE.UNREADABLE,
	},
	[LEAD_REJECTION.HONEYPOT]: {
		...BAD_REQUEST,
		message: LEAD_MESSAGE.NOT_SUBMITTED,
	},
	[LEAD_REJECTION.INVALID_FIELDS]: {
		...INVALID,
		message: LEAD_MESSAGE.CHECK_FIELDS,
	},
	[LEAD_REJECTION.SECURITY_CHECK]: {
		...INVALID,
		message: LEAD_MESSAGE.SECURITY_CHECK,
	},
	[LEAD_REJECTION.RATE_LIMITED]: {
		code: ERROR_CODE.RATE_LIMITED,
		status: HTTP_STATUS.TOO_MANY_REQUESTS,
		message: LEAD_MESSAGE.RATE_LIMITED,
		headers: {
			[HTTP_HEADER.RETRY_AFTER]: String(LEAD_RATE_LIMIT.RETRY_AFTER_SECONDS),
		},
	},
};

const OUTAGE_MESSAGE: Record<TLeadOutage, string> = {
	[LEAD_OUTAGE.CONFIGURATION]: LEAD_MESSAGE.SAVE_UNAVAILABLE,
	[LEAD_OUTAGE.CLIENT_ADDRESS]: LEAD_MESSAGE.FORM_UNAVAILABLE,
	[LEAD_OUTAGE.STORAGE]: LEAD_MESSAGE.SAVE_UNAVAILABLE,
};

const CONFIGURATION_INVALID = "Lead capture settings are missing:";
const STORAGE_CORRUPT = "A stored lead file is not valid JSON:";
const EMAIL_REJECTED = "The email provider rejected the message with status";
const LIST_SEPARATOR = ", ";

export class ELeadRejected extends EAppError {
	readonly reason: TLeadRejection;

	constructor(reason: TLeadRejection, details: TLeadRejectionDetails = {}) {
		super({ ...REJECTION_SHAPE[reason], ...details });
		this.name = LEAD_ERROR_NAME.REJECTED;
		this.reason = reason;
	}
}

export class ELeadUnavailable extends EAppError {
	readonly outage: TLeadOutage;

	constructor(outage: TLeadOutage, cause?: unknown) {
		super({
			code: ERROR_CODE.SERVICE_UNAVAILABLE,
			status: HTTP_STATUS.SERVICE_UNAVAILABLE,
			message: OUTAGE_MESSAGE[outage],
			cause,
		});
		this.name = LEAD_ERROR_NAME.UNAVAILABLE;
		this.outage = outage;
	}
}

export class ELeadConfigurationInvalid extends Error {
	readonly missing: readonly TLeadSetting[];

	constructor(missing: readonly TLeadSetting[], cause?: unknown) {
		super(`${CONFIGURATION_INVALID} ${A.join(missing, LIST_SEPARATOR)}`, {
			cause,
		});
		this.name = LEAD_ERROR_NAME.CONFIGURATION_INVALID;
		this.missing = missing;
	}
}

export class ELeadStorageCorrupt extends Error {
	constructor(fileName: string) {
		super(`${STORAGE_CORRUPT} ${fileName}`);
		this.name = LEAD_ERROR_NAME.STORAGE_CORRUPT;
	}
}

export class ELeadEmailRejected extends Error {
	readonly code: string;
	readonly providerStatus: number;

	constructor(providerStatus: number, providerError: string) {
		super(`${EMAIL_REJECTED} ${providerStatus}`);
		this.name = LEAD_ERROR_NAME.EMAIL_REJECTED;
		this.code = providerError;
		this.providerStatus = providerStatus;
	}
}
