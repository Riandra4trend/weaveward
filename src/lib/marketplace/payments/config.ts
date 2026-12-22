import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ENV_KEY,
	MARKETPLACE_LOG_EVENT,
	MIDTRANS_ENVIRONMENT,
	MIDTRANS_ORIGIN,
	MIDTRANS_PATH,
	type TMidtransEnvironment,
} from "../constants";
import type { TMarketplaceEnvironment } from "../environment";
import { marketplaceUnavailable } from "../errors";
import { DANA_ENABLED_VALUE } from "./constants";

export type TMidtransConfig = {
	serverKey: string;
	signatureSecretKeys: string[];
	clientKey: string;
	environment: TMidtransEnvironment;
	apiOrigin: string;
	appOrigin: string;
	danaEnabled: boolean;
};

export type TSnapClientConfig = {
	clientKey: string;
	scriptUrl: string;
	danaEnabled: boolean;
};

type TMidtransOrigins = {
	api: string;
	app: string;
};

export const midtransConfigFrom = (
	env: TMarketplaceEnvironment,
): TMidtransConfig => {
	const environment =
		env.MIDTRANS_ENVIRONMENT === MIDTRANS_ENVIRONMENT.PRODUCTION
			? MIDTRANS_ENVIRONMENT.PRODUCTION
			: MIDTRANS_ENVIRONMENT.SANDBOX;
	const origins = match(environment)
		.with(
			MIDTRANS_ENVIRONMENT.PRODUCTION,
			(): TMidtransOrigins => ({
				api: MIDTRANS_ORIGIN.API_PRODUCTION,
				app: MIDTRANS_ORIGIN.APP_PRODUCTION,
			}),
		)
		.with(
			MIDTRANS_ENVIRONMENT.SANDBOX,
			(): TMidtransOrigins => ({
				api: MIDTRANS_ORIGIN.API_SANDBOX,
				app: MIDTRANS_ORIGIN.APP_SANDBOX,
			}),
		)
		.exhaustive();
	return {
		serverKey: env.MIDTRANS_SERVER_KEY ?? "",
		signatureSecretKeys: [
			...A.filter(
				[
					env.MIDTRANS_SIGNATURE_SECRET_KEY ?? "",
					env.MIDTRANS_SIGNATURE_SECRET_KEY_PREVIOUS ?? "",
				],
				S.isNotEmpty,
			),
		],
		clientKey: env.MIDTRANS_CLIENT_KEY ?? "",
		environment,
		apiOrigin: origins.api,
		appOrigin: origins.app,
		danaEnabled: env.MIDTRANS_DANA_ENABLED === DANA_ENABLED_VALUE,
	};
};

export const requireMidtransServerKey = (config: TMidtransConfig): string => {
	if (config.serverKey === "") {
		throw marketplaceUnavailable(
			MARKETPLACE_MESSAGE.ERROR.PAYMENT_NOT_CONFIGURED,
		);
	}
	return config.serverKey;
};

export const requireMidtransSignatureSecrets = (
	config: TMidtransConfig,
): readonly string[] => {
	if (A.isEmpty(config.signatureSecretKeys)) {
		logger.error(MARKETPLACE_LOG_EVENT.MISCONFIGURED, {
			missing: MARKETPLACE_ENV_KEY.MIDTRANS_SIGNATURE_SECRET_KEY,
		});
		throw marketplaceUnavailable(
			MARKETPLACE_MESSAGE.PAYMENT.SIGNATURE_NOT_CONFIGURED,
		);
	}
	return config.signatureSecretKeys;
};

export const snapClientConfig = (
	config: TMidtransConfig,
): TSnapClientConfig => ({
	clientKey: config.clientKey,
	scriptUrl: `${config.appOrigin}${MIDTRANS_PATH.SNAP_SCRIPT}`,
	danaEnabled: config.danaEnabled,
});
