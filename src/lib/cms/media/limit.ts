import { CMS_MESSAGE } from "@/messages";
import { MAX_D1_MEDIA_BYTES, MAX_MEDIA_BYTES } from "../constants";
import type { TCmsEnvironment } from "../environment";

export type TMediaLimit = {
	maxBytes: number;
	message: string;
};

const D1_LIMIT: TMediaLimit = {
	maxBytes: MAX_D1_MEDIA_BYTES,
	message: CMS_MESSAGE.ERROR.UPLOAD_TOO_LARGE_D1,
};

const LOCAL_LIMIT: TMediaLimit = {
	maxBytes: MAX_MEDIA_BYTES,
	message: CMS_MESSAGE.ERROR.UPLOAD_TOO_LARGE_LOCAL,
};

export const mediaLimit = (env: TCmsEnvironment): TMediaLimit =>
	env.LEADS_DB ? D1_LIMIT : LOCAL_LIMIT;
