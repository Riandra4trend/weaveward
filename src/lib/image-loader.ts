import { S } from "@mobily/ts-belt";
import { match } from "ts-pattern";

export type TImageLoaderInput = {
	src: string;
	width: number;
	quality?: number;
};

const VARIANT_SOURCE = /^\/(?:uploads|media)\/.+(?<!-400|-800)\.webp$/;
const WEBP_EXTENSION = /\.webp$/;
const SMALL_WIDTH = 400;
const MEDIUM_WIDTH = 800;
const SMALL_VARIANT = "-400.webp";
const MEDIUM_VARIANT = "-800.webp";
const QUERY_START = "?";
const QUERY_JOIN = "&";
const WIDTH_PARAMETER = "w=";

const withWidth = (input: TImageLoaderInput): string =>
	`${input.src}${S.includes(input.src, QUERY_START) ? QUERY_JOIN : QUERY_START}${WIDTH_PARAMETER}${input.width}`;

const variant = (src: string, suffix: string): string =>
	S.replaceByRe(src, WEBP_EXTENSION, suffix);

const imageLoader = (input: TImageLoaderInput): string =>
	match(input)
		.when(
			(value): boolean => !VARIANT_SOURCE.test(value.src),
			(value): string => withWidth(value),
		)
		.when(
			(value): boolean => value.width <= SMALL_WIDTH,
			(value): string => variant(value.src, SMALL_VARIANT),
		)
		.when(
			(value): boolean => value.width <= MEDIUM_WIDTH,
			(value): string => variant(value.src, MEDIUM_VARIANT),
		)
		.otherwise((value): string => value.src);

export default imageLoader;
