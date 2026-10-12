import { A, D, G, pipe, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import {
	API_OUTCOME,
	describeFailure,
	HTTP_METHOD,
	isNotFound,
	type TApiFailed,
	type TApiOk,
} from "../lib/api-client.mjs";
import { heading, report, STATUS } from "../lib/report.mjs";
import {
	AI_CRAWL_CONTROL_RULE,
	DESIRED_BOT_MANAGEMENT,
	RULESET_PHASE,
	type TBotValue,
} from "./constants.mjs";
import {
	applyChange,
	readOrReport,
	type TZoneContext,
	zonePath,
} from "./context.mjs";
import { ZONE_MESSAGE } from "./messages.mjs";

type TBotState = Readonly<Record<string, unknown>>;

type TBotField = readonly [string, TBotValue];

type TWafRule = {
	id: string;
	description?: string;
	action?: string;
	enabled?: boolean;
};

type TRuleset = {
	id: string;
	rules?: readonly TWafRule[];
};

const BOT_PATH = "/bot_management";
const WAF_ENTRYPOINT_PATH = `/rulesets/phases/${RULESET_PHASE.FIREWALL_CUSTOM}/entrypoint`;
const FIELD_SEPARATOR = ", ";
const FIELD_ASSIGN = "=";
const EMPTY = "";

const DESIRED_FIELDS: readonly TBotField[] = D.toPairs(DESIRED_BOT_MANAGEMENT);

const isReturned = (state: TBotState, field: TBotField): boolean =>
	A.includes(D.keys(state), field[0]);

const differs = (state: TBotState, field: TBotField): boolean =>
	state[field[0]] !== field[1];

const describeFields = (fields: readonly TBotField[]): string =>
	A.join(
		A.map(
			fields,
			(field: TBotField): string =>
				`${field[0]}${FIELD_ASSIGN}${String(field[1])}`,
		),
		FIELD_SEPARATOR,
	);

const readBotState = (context: TZoneContext): Promise<TBotState | null> =>
	readOrReport<TBotState>(
		context,
		{ method: HTTP_METHOD.GET, path: zonePath(context, BOT_PATH) },
		ZONE_MESSAGE.BOTS_LABEL,
	);

const verifyBotState = async (
	context: TZoneContext,
	fields: readonly TBotField[],
): Promise<void> => {
	const state = await readBotState(context);
	if (G.isNullable(state)) {
		return;
	}
	const drift = A.filter(fields, (field: TBotField): boolean =>
		differs(state, field),
	);
	match(A.isEmpty(drift))
		.with(true, (): void => report(STATUS.OK, ZONE_MESSAGE.BOTS_VERIFIED))
		.with(false, (): void =>
			report(STATUS.FAIL, ZONE_MESSAGE.BOTS_DRIFT(describeFields(drift))),
		)
		.exhaustive();
};

const updateBotState = async (
	context: TZoneContext,
	state: TBotState,
): Promise<void> => {
	const offered = A.filter(DESIRED_FIELDS, (field: TBotField): boolean =>
		isReturned(state, field),
	);
	const absent = A.filter(
		DESIRED_FIELDS,
		(field: TBotField): boolean => !isReturned(state, field),
	);
	const changes = A.filter(offered, (field: TBotField): boolean =>
		differs(state, field),
	);
	if (A.isEmpty(offered)) {
		report(STATUS.WARN, ZONE_MESSAGE.BOTS_NONE_OFFERED);
		return;
	}
	if (A.isNotEmpty(absent)) {
		report(STATUS.INFO, ZONE_MESSAGE.BOTS_NOT_OFFERED(describeFields(absent)));
	}
	if (A.isEmpty(changes)) {
		report(
			STATUS.OK,
			A.isEmpty(absent) ? ZONE_MESSAGE.BOTS_OK : ZONE_MESSAGE.BOTS_REPORTED_OK,
		);
		return;
	}
	const applied = await applyChange(
		context,
		ZONE_MESSAGE.BOTS_CHANGE(describeFields(changes)),
		{
			method: HTTP_METHOD.PUT,
			path: zonePath(context, BOT_PATH),
			body: D.fromPairs(changes),
		},
	);
	if (applied && context.apply) {
		await verifyBotState(context, offered);
	}
};

const ruleState = (rule: TWafRule): string =>
	rule.enabled === false
		? ZONE_MESSAGE.RULE_DISABLED
		: ZONE_MESSAGE.RULE_ENABLED;

const findCrawlControlRule = (ruleset: TRuleset): TWafRule | undefined =>
	pipe(
		ruleset.rules ?? [],
		A.find((candidate: TWafRule): boolean =>
			S.includes(candidate.description ?? EMPTY, AI_CRAWL_CONTROL_RULE),
		),
		(rule: TWafRule | null | undefined): TWafRule | undefined =>
			rule ?? undefined,
	);

const reportCrawlControlRule = async (context: TZoneContext): Promise<void> => {
	const result = await context.client.send<TRuleset>({
		method: HTTP_METHOD.GET,
		path: zonePath(context, WAF_ENTRYPOINT_PATH),
	});
	match(result)
		.with({ outcome: API_OUTCOME.FAILED }, (failure: TApiFailed): void =>
			match(isNotFound(failure))
				.with(true, (): void => report(STATUS.OK, ZONE_MESSAGE.WAF_NONE))
				.with(false, (): void =>
					report(
						STATUS.WARN,
						ZONE_MESSAGE.WAF_UNREADABLE(describeFailure(failure)),
					),
				)
				.exhaustive(),
		)
		.with({ outcome: API_OUTCOME.OK }, (found: TApiOk<TRuleset>): void =>
			match(findCrawlControlRule(found.value))
				.with(P.nullish, (): void => report(STATUS.OK, ZONE_MESSAGE.WAF_CLEAR))
				.otherwise((rule: TWafRule): void =>
					report(
						STATUS.WARN,
						ZONE_MESSAGE.WAF_FOUND(
							rule.action ?? ZONE_MESSAGE.UNKNOWN,
							ruleState(rule),
						),
					),
				),
		)
		.exhaustive();
};

export const configureBots = async (context: TZoneContext): Promise<void> => {
	heading(ZONE_MESSAGE.SECTION_BOTS);
	const state = await readBotState(context);
	if (G.isNotNullable(state)) {
		await updateBotState(context, state);
	}
	await reportCrawlControlRule(context);
};
