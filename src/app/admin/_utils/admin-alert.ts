import { ECmsRequestError } from "./cms-request-error";

export type TAdminAlert = {
	message: string;
	reference?: string;
};

export const alertOf = (message: string): TAdminAlert => ({ message });

export const alertFrom = (cause: unknown, fallback: string): TAdminAlert =>
	cause instanceof ECmsRequestError
		? { message: cause.message, reference: cause.reference }
		: alertOf(fallback);
