import { S } from "@mobily/ts-belt";

const PATH_SEPARATOR = "/";

export const isWithinPath = (pathname: string, base: string): boolean =>
	pathname === base || S.startsWith(pathname, `${base}${PATH_SEPARATOR}`);
