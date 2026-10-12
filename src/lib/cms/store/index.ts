import "server-only";
import { CMS_MESSAGE } from "@/messages";
import { cmsEnvironment } from "../environment";
import { cmsUnavailable } from "../error";
import { createD1CmsStore } from "./d1";
import { createLocalCmsStore } from "./local";
import type { TCmsStore } from "./types";

export { createD1CmsStore } from "./d1";
export { createLocalCmsStore } from "./local";
export type {
	TCmsBinding,
	TCmsDatabase,
	TCmsStatement,
	TCmsStore,
} from "./types";

const LOCAL_DATA_FOLDER = "/.data/cms";

const localDataDirectory = (): string =>
	process.env.CMS_DATA_DIR || `${process.cwd()}${LOCAL_DATA_FOLDER}`;

export const cmsStore = (): TCmsStore => {
	const runtime = cmsEnvironment();
	if (runtime.env.LEADS_DB) {
		return createD1CmsStore(runtime.env.LEADS_DB);
	}
	if (runtime.cloudflare) {
		throw cmsUnavailable(CMS_MESSAGE.ERROR.DATABASE_NOT_CONFIGURED);
	}
	return createLocalCmsStore(localDataDirectory());
};
