export const INDEXNOW = {
	KEY: "ae7a255219886ef5f77a83b1429dd778",
	ENDPOINT: "https://api.indexnow.org/indexnow",
	BATCH_SIZE: 10_000,
	KEY_FILE_EXTENSION: ".txt",
} as const;

export const indexNowKeyPath = (): string =>
	`/${INDEXNOW.KEY}${INDEXNOW.KEY_FILE_EXTENSION}`;
