export const STATUS = {
	OK: "ok",
	INFO: "info",
	PLAN: "plan",
	DONE: "done",
	WARN: "warn",
	FAIL: "fail",
} as const;

export type TStatus = (typeof STATUS)[keyof typeof STATUS];

type TTally = Record<TStatus, number>;

const LABEL_WIDTH = 8;
const SECTION_MARK = "==";
const NEWLINE = "\n";
const SPACE = " ";
const OPEN_LABEL = "[";
const CLOSE_LABEL = "]";

const tally: TTally = {
	[STATUS.OK]: 0,
	[STATUS.INFO]: 0,
	[STATUS.PLAN]: 0,
	[STATUS.DONE]: 0,
	[STATUS.WARN]: 0,
	[STATUS.FAIL]: 0,
};

const write = (line: string): void => {
	process.stdout.write(`${line}${NEWLINE}`);
};

const label = (status: TStatus): string =>
	`${OPEN_LABEL}${status}${CLOSE_LABEL}`.padEnd(LABEL_WIDTH, SPACE);

export const heading = (title: string): void => {
	write(`${NEWLINE}${SECTION_MARK} ${title}`);
};

export const report = (status: TStatus, text: string): void => {
	tally[status] += 1;
	write(`${label(status)}${text}`);
};

export const detail = (text: string): void => {
	write(`${SPACE.repeat(LABEL_WIDTH)}${text}`);
};

export const plain = (text: string): void => {
	write(text);
};

export const statusCount = (status: TStatus): number => tally[status];

export const hasFailures = (): boolean => tally[STATUS.FAIL] > 0;
