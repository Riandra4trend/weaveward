import { A, D, G, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";

export type TArgValue = string | boolean;

export type TArgSpec = {
	flags: readonly string[];
	options: readonly string[];
};

export type TParsedArgs = {
	values: Readonly<Record<string, TArgValue>>;
	errors: readonly string[];
};

type TToken = {
	name: string;
	inline: string | undefined;
};

type TParseState = {
	tokens: readonly string[];
	spec: TArgSpec;
	parsed: TParsedArgs;
};

const OPTION_PREFIX = "--";
const ASSIGN = "=";
const NEXT_TOKEN = 1;

const ARG_ERROR = {
	UNEXPECTED: (token: string): string =>
		`Unexpected argument "${token}". Every option starts with --.`,
	UNKNOWN: (name: string): string => `Unknown option --${name}.`,
	FLAG_WITH_VALUE: (name: string): string =>
		`--${name} is a switch and takes no value.`,
	MISSING_VALUE: (name: string): string => `--${name} needs a value.`,
} as const;

const EMPTY_ARGS: TParsedArgs = { values: {}, errors: [] };

const withValue = (
	parsed: TParsedArgs,
	name: string,
	value: TArgValue,
): TParsedArgs => ({ ...parsed, values: D.set(parsed.values, name, value) });

const withError = (parsed: TParsedArgs, error: string): TParsedArgs => ({
	...parsed,
	errors: A.append(parsed.errors, error),
});

const tokenOf = (raw: string): TToken => {
	const body = S.sliceToEnd(raw, OPTION_PREFIX.length);
	const split = S.indexOf(body, ASSIGN);
	return G.isNullable(split)
		? { name: body, inline: undefined }
		: {
				name: S.slice(body, 0, split),
				inline: S.sliceToEnd(body, split + NEXT_TOKEN),
			};
};

const isOptionToken = (raw: string): boolean =>
	S.startsWith(raw, OPTION_PREFIX);

const parseFlag = (state: TParseState, token: TToken): TParsedArgs =>
	parseFrom({
		...state,
		parsed: G.isNullable(token.inline)
			? withValue(state.parsed, token.name, true)
			: withError(state.parsed, ARG_ERROR.FLAG_WITH_VALUE(token.name)),
	});

const parseOption = (state: TParseState, token: TToken): TParsedArgs => {
	const next = A.head(state.tokens);
	const takesNext =
		G.isNullable(token.inline) && G.isNotNullable(next) && !isOptionToken(next);
	const value = takesNext ? next : token.inline;
	const tokens = takesNext ? A.drop(state.tokens, NEXT_TOKEN) : state.tokens;
	return parseFrom({
		...state,
		tokens,
		parsed: G.isNullable(value)
			? withError(state.parsed, ARG_ERROR.MISSING_VALUE(token.name))
			: withValue(state.parsed, token.name, value),
	});
};

const parseToken = (state: TParseState, raw: string): TParsedArgs => {
	const token = tokenOf(raw);
	return match(token)
		.when(
			(candidate: TToken): boolean =>
				A.includes(state.spec.flags, candidate.name),
			(flag: TToken): TParsedArgs => parseFlag(state, flag),
		)
		.when(
			(candidate: TToken): boolean =>
				A.includes(state.spec.options, candidate.name),
			(option: TToken): TParsedArgs => parseOption(state, option),
		)
		.otherwise(
			(unknown: TToken): TParsedArgs =>
				parseFrom({
					...state,
					parsed: withError(state.parsed, ARG_ERROR.UNKNOWN(unknown.name)),
				}),
		);
};

const parseFrom = (state: TParseState): TParsedArgs => {
	const raw = A.head(state.tokens);
	if (G.isNullable(raw)) {
		return state.parsed;
	}
	const rest = { ...state, tokens: A.drop(state.tokens, NEXT_TOKEN) };
	return isOptionToken(raw)
		? parseToken(rest, raw)
		: parseFrom({
				...rest,
				parsed: withError(state.parsed, ARG_ERROR.UNEXPECTED(raw)),
			});
};

export const parseArgs = (
	argv: readonly string[],
	spec: TArgSpec,
): TParsedArgs => parseFrom({ tokens: argv, spec, parsed: EMPTY_ARGS });

export const flagValue = (parsed: TParsedArgs, name: string): boolean =>
	D.get(parsed.values, name) === true;

export const optionValue = (
	parsed: TParsedArgs,
	name: string,
): string | undefined => {
	const value = D.get(parsed.values, name);
	return G.isString(value) ? value : undefined;
};
