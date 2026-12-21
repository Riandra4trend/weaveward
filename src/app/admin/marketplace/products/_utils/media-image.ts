import { S } from "@mobily/ts-belt";
import { MEDIA_SRC_PREFIX } from "./media-constants";

export type TImageSize = {
	width: number;
	height: number;
};

const LOAD = "load";
const ERROR = "error";

export const isPreviewableSrc = (src: string): boolean =>
	(S.startsWith(src, MEDIA_SRC_PREFIX.LOCAL) &&
		!S.startsWith(src, MEDIA_SRC_PREFIX.PROTOCOL_RELATIVE)) ||
	(S.startsWith(src, MEDIA_SRC_PREFIX.HTTPS) &&
		S.length(src) > S.length(MEDIA_SRC_PREFIX.HTTPS));

export const readImageSize = (src: string): Promise<TImageSize | null> => {
	const { promise, resolve } = Promise.withResolvers<TImageSize | null>();
	const image = new Image();
	image.addEventListener(LOAD, (): void =>
		resolve({ width: image.naturalWidth, height: image.naturalHeight }),
	);
	image.addEventListener(ERROR, (): void => resolve(null));
	image.src = src;
	return promise;
};

export const focusSoon = (id: string): void => {
	window.requestAnimationFrame((): void => {
		window.requestAnimationFrame((): void => {
			document.getElementById(id)?.focus();
		});
	});
};
