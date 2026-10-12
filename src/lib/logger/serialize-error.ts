import { G } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";

export type TSerializedError = {
	name: string;
	message: string;
	code?: string;
	stack?: string;
	cause?: TSerializedError;
};

const MAX_CAUSE_DEPTH = 3;

const NON_ERROR_NAME = "NonError";

const errorCode = (error: Error): string | undefined => {
	const code = (error as Error & { code?: unknown }).code;
	return G.isString(code) ? code : undefined;
};

export const serializeError = (error: unknown, depth = 0): TSerializedError =>
	match(error)
		.with(
			P.instanceOf(Error),
			(value): TSerializedError => ({
				name: value.name,
				message: value.message,
				code: errorCode(value),
				stack: value.stack,
				cause:
					value.cause === undefined || depth >= MAX_CAUSE_DEPTH
						? undefined
						: serializeError(value.cause, depth + 1),
			}),
		)
		.otherwise(
			(value): TSerializedError => ({
				name: NON_ERROR_NAME,
				message: String(value),
			}),
		);
