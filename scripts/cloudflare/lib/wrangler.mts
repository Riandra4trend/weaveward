import { spawn, type StdioOptions } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { A, G, pipe, S } from "@mobily/ts-belt";
import { REPO_ROOT } from "./paths.mjs";

export const WRANGLER_OUTPUT = {
	CAPTURE: "capture",
	SHOW: "show",
} as const;

export type TWranglerOutput =
	(typeof WRANGLER_OUTPUT)[keyof typeof WRANGLER_OUTPUT];

export type TWranglerCall = {
	args: readonly string[];
	output: TWranglerOutput;
	input?: string;
	accountId?: string;
};

export type TWranglerResult = {
	code: number;
	stdout: string;
	stderr: string;
};

type TJsonScan = {
	lines: readonly string[];
	index: number;
};

const require = createRequire(import.meta.url);
const WRANGLER_PACKAGE = "wrangler/package.json";
const WRANGLER_ENTRY = path.join("bin", "wrangler.js");
const UTF8 = "utf8";
const PIPE = "pipe";
const IGNORE = "ignore";
const INHERIT = "inherit";
const FAILED_TO_START = 1;
const SUCCESS = 0;
const NEWLINE = "\n";
const LINE_BREAK = /\r?\n/;
const JSON_START = /^\s*[[{]/;
const MAX_REASON_LENGTH = 300;
const ERROR_MARKER = "[ERROR]";
const NO_OUTPUT = "Wrangler printed no output";
const ACCOUNT_ID_VARIABLE = "CLOUDFLARE_ACCOUNT_ID";
const PLAIN_OUTPUT_ENV: Readonly<Record<string, string>> = {
	FORCE_COLOR: "0",
	NO_COLOR: "1",
};
const DATA_EVENT = "data";
const ERROR_EVENT = "error";
const CLOSE_EVENT = "close";

const wranglerEntry = (): string =>
	path.join(path.dirname(require.resolve(WRANGLER_PACKAGE)), WRANGLER_ENTRY);

const isCapture = (call: TWranglerCall): boolean =>
	call.output === WRANGLER_OUTPUT.CAPTURE;

const stdioFor = (call: TWranglerCall): StdioOptions => [
	G.isNullable(call.input) ? IGNORE : PIPE,
	isCapture(call) ? PIPE : INHERIT,
	isCapture(call) ? PIPE : INHERIT,
];

const environmentFor = (call: TWranglerCall): NodeJS.ProcessEnv => ({
	...process.env,
	...(isCapture(call) ? PLAIN_OUTPUT_ENV : {}),
	...(G.isNullable(call.accountId)
		? {}
		: { [ACCOUNT_ID_VARIABLE]: call.accountId }),
});

export const runWrangler = (call: TWranglerCall): Promise<TWranglerResult> =>
	new Promise((resolve: (result: TWranglerResult) => void): void => {
		const stdout: string[] = [];
		const stderr: string[] = [];
		const child = spawn(process.execPath, [wranglerEntry(), ...call.args], {
			cwd: REPO_ROOT,
			env: environmentFor(call),
			stdio: stdioFor(call),
		});
		child.stdout?.setEncoding(UTF8).on(DATA_EVENT, (chunk: string): void => {
			stdout.push(chunk);
		});
		child.stderr?.setEncoding(UTF8).on(DATA_EVENT, (chunk: string): void => {
			stderr.push(chunk);
		});
		child.on(ERROR_EVENT, (error: Error): void => {
			resolve({
				code: FAILED_TO_START,
				stdout: A.join(stdout, ""),
				stderr: error.message,
			});
		});
		child.on(CLOSE_EVENT, (code: number | null): void => {
			resolve({
				code: code ?? FAILED_TO_START,
				stdout: A.join(stdout, ""),
				stderr: A.join(stderr, ""),
			});
		});
		if (G.isNotNullable(call.input)) {
			child.stdin?.end(call.input);
		}
	});

export const succeeded = (result: TWranglerResult): boolean =>
	result.code === SUCCESS;

const linesOf = (text: string): readonly string[] =>
	A.filterMap(
		S.splitByRe(text, LINE_BREAK),
		(line: string | null | undefined): string | undefined => line ?? undefined,
	);

const tryParse = (text: string): unknown => {
	try {
		return JSON.parse(text) as unknown;
	} catch {
		return undefined;
	}
};

const scanForJson = (scan: TJsonScan): unknown => {
	const line = A.get(scan.lines, scan.index);
	if (G.isNullable(line)) {
		return undefined;
	}
	const parsed = JSON_START.test(line)
		? tryParse(A.join(A.drop(scan.lines, scan.index), NEWLINE))
		: undefined;
	return G.isNullable(parsed)
		? scanForJson({ ...scan, index: scan.index + 1 })
		: parsed;
};

export const parseJsonOutput = (text: string): unknown =>
	scanForJson({ lines: linesOf(text), index: 0 });

export const failureReason = (result: TWranglerResult): string => {
	const lines = pipe(
		linesOf(`${result.stderr}${NEWLINE}${result.stdout}`),
		A.map((line: string): string => S.trim(line)),
		A.filter((line: string): boolean => !S.isEmpty(line)),
	);
	const reason =
		A.find(lines, (line: string): boolean => S.includes(line, ERROR_MARKER)) ??
		A.head(lines);
	return S.slice(reason ?? NO_OUTPUT, 0, MAX_REASON_LENGTH);
};
