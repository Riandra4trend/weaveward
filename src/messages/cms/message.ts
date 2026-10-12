import { CMS_EDITOR_MESSAGE } from "./editor";
import { CMS_EDITOR_SIDEBAR_MESSAGE } from "./editor-sidebar";
import { CMS_ERROR_MESSAGE } from "./error";
import { CMS_FIELD_MESSAGE } from "./field";
import { CMS_LIBRARY_MESSAGE } from "./library";
import { CMS_LOGIN_MESSAGE } from "./login";
import { CMS_SHARED_MESSAGE } from "./shared";
import { CMS_WORKSPACE_MESSAGE } from "./workspace";

export const CMS_MESSAGE = {
	SHARED: CMS_SHARED_MESSAGE,
	LOGIN: CMS_LOGIN_MESSAGE,
	WORKSPACE: CMS_WORKSPACE_MESSAGE,
	LIBRARY: CMS_LIBRARY_MESSAGE,
	EDITOR: CMS_EDITOR_MESSAGE,
	EDITOR_SIDEBAR: CMS_EDITOR_SIDEBAR_MESSAGE,
	FIELD: CMS_FIELD_MESSAGE,
	ERROR: CMS_ERROR_MESSAGE,
} as const;
