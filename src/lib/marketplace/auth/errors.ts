import { ERROR_CODE } from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import { EMarketplaceError, marketplaceInvalid } from "../errors";

const COPY = MARKETPLACE_MESSAGE.AUTH;

export class EMarketplaceAuthError extends EMarketplaceError {}

export const invalidCredentials = (): EMarketplaceAuthError =>
	new EMarketplaceAuthError({
		code: ERROR_CODE.UNAUTHORIZED,
		status: HTTP_STATUS.UNAUTHORIZED,
		message: COPY.INVALID_CREDENTIALS,
	});

export const invalidAuthToken = (): EMarketplaceError =>
	marketplaceInvalid(COPY.TOKEN_INVALID, { token: COPY.TOKEN_INVALID });

export const wrongCurrentPassword = (field: string): EMarketplaceError =>
	marketplaceInvalid(COPY.PASSWORD_CURRENT_WRONG, {
		[field]: COPY.PASSWORD_CURRENT_WRONG,
	});
