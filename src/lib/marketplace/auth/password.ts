import { S } from "@mobily/ts-belt";
import {
	hashCmsPassword,
	passwordParts,
	type TPasswordParts,
	verifyCmsPassword,
} from "@/lib/cms/auth/password";

const DECOY_CHARACTER = "A";
const DECOY_SALT_LENGTH = 22;
const DECOY_DIGEST_LENGTH = 43;
const DECOY_PREFIX = "pbkdf2-sha256$100000$";
const DECOY_SEPARATOR = "$";

export const DECOY_PASSWORD_HASH = `${DECOY_PREFIX}${S.repeat(DECOY_CHARACTER, DECOY_SALT_LENGTH)}${DECOY_SEPARATOR}${S.repeat(DECOY_CHARACTER, DECOY_DIGEST_LENGTH)}`;

const DECOY_PARTS = passwordParts(DECOY_PASSWORD_HASH) as TPasswordParts;

export const hashCustomerPassword = (password: string): Promise<string> =>
	hashCmsPassword(password);

export const verifyCustomerPassword = async (
	password: string,
	hash: string | null,
): Promise<boolean> => {
	const parts = hash === null ? null : passwordParts(hash);
	const matches = await verifyCmsPassword(password, parts ?? DECOY_PARTS);
	return parts !== null && matches;
};
