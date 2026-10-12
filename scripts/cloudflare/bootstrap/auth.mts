import { A, G, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { detail, heading, report, STATUS } from "../lib/report.mjs";
import {
	parseJsonOutput,
	runWrangler,
	succeeded,
	WRANGLER_OUTPUT,
} from "../lib/wrangler.mjs";
import { BOOTSTRAP_MESSAGE } from "./messages.mjs";

export type TAccount = {
	id: string;
	name: string;
};

type TIdentity = {
	loggedIn?: boolean;
	email?: string;
	authType?: string;
	accounts?: readonly TAccount[];
};

type TAccountChoice = {
	accounts: readonly TAccount[];
	requested: string | undefined;
};

const WHOAMI_ARGS: readonly string[] = ["whoami", "--json"];
const ACCOUNT_VARIABLE = "CLOUDFLARE_ACCOUNT_ID";
const TOKEN_VARIABLE = "CLOUDFLARE_API_TOKEN";
const SINGLE_ACCOUNT = 1;
const NO_ACCOUNTS = 0;

const shellValue = (name: string): string | undefined => {
	const value = process.env[name];
	return G.isString(value) && !S.isEmpty(S.trim(value))
		? S.trim(value)
		: undefined;
};

const chosen = (account: TAccount): TAccount => {
	report(STATUS.OK, BOOTSTRAP_MESSAGE.ACCOUNT(account.name, account.id));
	return account;
};

const requestedAccount = (
	choice: TAccountChoice,
	id: string,
): TAccount | null =>
	match(
		A.find(choice.accounts, (account: TAccount): boolean => account.id === id),
	)
		.with(P.nullish, (): null => {
			report(STATUS.FAIL, BOOTSTRAP_MESSAGE.ACCOUNT_NOT_FOUND(id));
			return null;
		})
		.otherwise((account: TAccount): TAccount => chosen(account));

const listAccounts = (accounts: readonly TAccount[]): null => {
	report(STATUS.FAIL, BOOTSTRAP_MESSAGE.MANY_ACCOUNTS);
	A.forEach(accounts, (account: TAccount): void => {
		detail(BOOTSTRAP_MESSAGE.ACCOUNT_LINE(account.id, account.name));
	});
	return null;
};

const chooseAccount = (choice: TAccountChoice): TAccount | null => {
	const requested = choice.requested;
	if (G.isNotNullable(requested)) {
		return requestedAccount(choice, requested);
	}
	return match(A.length(choice.accounts))
		.with(NO_ACCOUNTS, (): null => {
			report(STATUS.FAIL, BOOTSTRAP_MESSAGE.NO_ACCOUNTS);
			return null;
		})
		.with(SINGLE_ACCOUNT, (): TAccount | null => {
			const account = A.head(choice.accounts);
			return G.isNullable(account) ? null : chosen(account);
		})
		.otherwise((): null => listAccounts(choice.accounts));
};

export const resolveAccount = async (): Promise<TAccount | null> => {
	heading(BOOTSTRAP_MESSAGE.SECTION_AUTH);
	if (G.isNotNullable(shellValue(TOKEN_VARIABLE))) {
		report(STATUS.WARN, BOOTSTRAP_MESSAGE.API_TOKEN_SET);
	}
	const result = await runWrangler({
		args: WHOAMI_ARGS,
		output: WRANGLER_OUTPUT.CAPTURE,
	});
	const identity = parseJsonOutput(result.stdout) as TIdentity | undefined;
	if (!succeeded(result) || identity?.loggedIn !== true) {
		report(STATUS.FAIL, BOOTSTRAP_MESSAGE.NOT_LOGGED_IN);
		return null;
	}
	report(
		STATUS.OK,
		BOOTSTRAP_MESSAGE.SIGNED_IN(
			identity.email ?? BOOTSTRAP_MESSAGE.UNKNOWN,
			identity.authType ?? BOOTSTRAP_MESSAGE.UNKNOWN,
		),
	);
	return chooseAccount({
		accounts: identity.accounts ?? [],
		requested: shellValue(ACCOUNT_VARIABLE),
	});
};
