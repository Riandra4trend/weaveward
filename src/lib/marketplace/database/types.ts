export type TMarketplaceBinding = string | number | ArrayBuffer | null;

export type TMarketplaceRunResult = {
	meta: { changes?: number };
};

export type TMarketplaceAllResult<T> = {
	results: T[];
};

export type TMarketplaceStatement = {
	bind: (...values: TMarketplaceBinding[]) => TMarketplaceStatement;
	run: () => Promise<TMarketplaceRunResult>;
	first: <T>() => Promise<T | null>;
	all: <T>() => Promise<TMarketplaceAllResult<T>>;
};

export type TMarketplaceDatabase = {
	prepare: (sql: string) => TMarketplaceStatement;
	batch: (
		statements: TMarketplaceStatement[],
	) => Promise<TMarketplaceRunResult[]>;
};
