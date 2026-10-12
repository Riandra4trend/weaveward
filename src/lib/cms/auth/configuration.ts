import "server-only";
import { CMS_MESSAGE } from "@/messages";
import { cmsEnvironment } from "../environment";
import { cmsUnavailable } from "../error";
import { passwordParts, type TPasswordParts } from "./password";

export type TCmsAuthConfiguration = {
	parts: TPasswordParts;
	secret: string;
};

const MIN_SECRET_LENGTH = 32;

const readConfiguration = (): TCmsAuthConfiguration | null => {
	const { env } = cmsEnvironment();
	const parts = env.CMS_PASSWORD_HASH
		? passwordParts(env.CMS_PASSWORD_HASH)
		: null;
	const secret = env.CMS_SESSION_SECRET;
	return parts && secret && secret.length >= MIN_SECRET_LENGTH
		? { parts, secret }
		: null;
};

export const cmsAuthConfigured = (): boolean => readConfiguration() !== null;

export const authConfiguration = (): TCmsAuthConfiguration => {
	const configuration = readConfiguration();
	if (!configuration) {
		throw cmsUnavailable(CMS_MESSAGE.ERROR.NOT_CONFIGURED);
	}
	return configuration;
};
