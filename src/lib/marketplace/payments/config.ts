import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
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

export const snapClientConfig = (
	config: TMidtransConfig,
): TSnapClientConfig => ({
	clientKey: config.clientKey,
	scriptUrl: `${config.appOrigin}${MIDTRANS_PATH.SNAP_SCRIPT}`,
	danaEnabled: config.danaEnabled,
});
