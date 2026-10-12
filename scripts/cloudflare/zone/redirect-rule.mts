import { A, G, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	API_OUTCOME,
	describeFailure,
	HTTP_METHOD,
	isNotFound,
	type TApiFailed,
	type TApiOk,
} from "../lib/api-client.mjs";
import { report, STATUS } from "../lib/report.mjs";
import { APEX_ORIGIN, RULESET_PHASE, WWW_HOSTNAME } from "./constants.mjs";
import { applyChange, type TZoneContext, zonePath } from "./context.mjs";
import { DNS_MESSAGE } from "./dns-messages.mjs";
import { ZONE_MESSAGE } from "./messages.mjs";

type TTargetUrl = {
	expression?: string;
	value?: string;
};

type TRedirectValue = {
	target_url?: TTargetUrl;
	status_code?: number;
	preserve_query_string?: boolean;
};

type TRedirectParameters = {
	from_value?: TRedirectValue;
};

type TRule = {
	id?: string;
	ref?: string;
	description?: string;
	expression?: string;
	action?: string;
	action_parameters?: TRedirectParameters;
	enabled?: boolean;
};

type TRuleset = {
	id: string;
	rules?: readonly TRule[];
};

const RULESETS_PATH = "/rulesets";
const PATH_SEPARATOR = "/";
const RULES_SEGMENT = "/rules";
const ENTRYPOINT_PATH = `${RULESETS_PATH}/phases/${RULESET_PHASE.DYNAMIC_REDIRECT}/entrypoint`;
const RULESET_KIND = "zone";
const RULESET_NAME = "Weaveward redirects";
const REDIRECT_ACTION = "redirect";
const PERMANENT_REDIRECT = 301;
const EMPTY = "";

const WWW_RULE: TRule = {
	ref: "weaveward_www_to_apex",
	description: "Redirect www.weaveward.com to https://weaveward.com",
	expression: `(http.host eq "${WWW_HOSTNAME}")`,
	action: REDIRECT_ACTION,
	action_parameters: {
		from_value: {
			target_url: {
				expression: `concat("${APEX_ORIGIN}", http.request.uri.path)`,
			},
			status_code: PERMANENT_REDIRECT,
			preserve_query_string: true,
		},
	},
	enabled: true,
};

const isWwwRule = (rule: TRule): boolean =>
	rule.ref === WWW_RULE.ref || rule.description === WWW_RULE.description;

const signature = (rule: TRule): string =>
	JSON.stringify([
		rule.expression,
		rule.action,
		rule.enabled !== false,
		rule.action_parameters?.from_value?.target_url?.expression,
		rule.action_parameters?.from_value?.status_code,
		rule.action_parameters?.from_value?.preserve_query_string,
	]);

const reportOtherWwwRules = (ruleset: TRuleset): void => {
	pipe(
		ruleset.rules ?? [],
		A.filter(
			(rule: TRule): boolean =>
				!isWwwRule(rule) && S.includes(rule.expression ?? EMPTY, WWW_HOSTNAME),
		),
		A.forEach((rule: TRule): void => {
			report(
				STATUS.WARN,
				DNS_MESSAGE.REDIRECT_OTHER(rule.description ?? rule.id ?? EMPTY),
			);
		}),
	);
};

const createRuleset = async (context: TZoneContext): Promise<void> => {
	await applyChange(context, DNS_MESSAGE.REDIRECT_CREATE_RULESET, {
		method: HTTP_METHOD.POST,
		path: zonePath(context, RULESETS_PATH),
		body: {
			name: RULESET_NAME,
			kind: RULESET_KIND,
			phase: RULESET_PHASE.DYNAMIC_REDIRECT,
			rules: [WWW_RULE],
		},
	});
};

const rulesPath = (context: TZoneContext, ruleset: TRuleset): string =>
	zonePath(
		context,
		`${RULESETS_PATH}${PATH_SEPARATOR}${ruleset.id}${RULES_SEGMENT}`,
	);

const rulePath = (
	context: TZoneContext,
	ruleset: TRuleset,
	ruleId: string,
): string => `${rulesPath(context, ruleset)}${PATH_SEPARATOR}${ruleId}`;

const syncRule = async (
	context: TZoneContext,
	ruleset: TRuleset,
): Promise<void> => {
	reportOtherWwwRules(ruleset);
	const existing = A.find(ruleset.rules ?? [], isWwwRule);
	if (G.isNullable(existing) || G.isNullable(existing.id)) {
		await applyChange(context, DNS_MESSAGE.REDIRECT_ADD_RULE, {
			method: HTTP_METHOD.POST,
			path: rulesPath(context, ruleset),
			body: WWW_RULE,
		});
		return;
	}
	const ruleId = existing.id;
	await match(signature(existing) === signature(WWW_RULE))
		.with(
			true,
			async (): Promise<void> => report(STATUS.OK, DNS_MESSAGE.REDIRECT_OK),
		)
		.with(false, async (): Promise<void> => {
			await applyChange(context, DNS_MESSAGE.REDIRECT_UPDATE_RULE, {
				method: HTTP_METHOD.PATCH,
				path: rulePath(context, ruleset, ruleId),
				body: { ...WWW_RULE, ref: existing.ref ?? WWW_RULE.ref },
			});
		})
		.exhaustive();
};

export const configureWwwRedirect = async (
	context: TZoneContext,
): Promise<void> => {
	const result = await context.client.send<TRuleset>({
		method: HTTP_METHOD.GET,
		path: zonePath(context, ENTRYPOINT_PATH),
	});
	await match(result)
		.with(
			{ outcome: API_OUTCOME.OK },
			(found: TApiOk<TRuleset>): Promise<void> =>
				syncRule(context, found.value),
		)
		.with(
			{ outcome: API_OUTCOME.FAILED },
			async (failure: TApiFailed): Promise<void> => {
				if (isNotFound(failure)) {
					await createRuleset(context);
					return;
				}
				report(
					STATUS.FAIL,
					ZONE_MESSAGE.READ_FAILED(
						DNS_MESSAGE.REDIRECT_LABEL,
						describeFailure(failure),
					),
				);
			},
		)
		.exhaustive();
};
