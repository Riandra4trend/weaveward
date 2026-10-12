import "server-only";
import { cookies } from "next/headers";
import type { TRequestContext } from "@/lib/http";
import { logger } from "@/lib/logger";
import { CMS_MESSAGE } from "@/messages";
import { CMS_COOKIE_NAME } from "../constants";
import { cmsUnauthorized } from "../error";
import { CMS_LOG_EVENT, cmsLogFields } from "../log-event";
import type { TCmsAdminState, TCmsSession } from "../types";
import { authConfiguration, cmsAuthConfigured } from "./configuration";
import { cmsRequestCookie } from "./cookie";
import { inspectCmsSession, verifyCmsSession } from "./session";

export const requireCmsAuth = async (
	request: Request,
	context: TRequestContext,
): Promise<TCmsSession> => {
	authConfiguration();
	const token = cmsRequestCookie(request);
	const check = await inspectCmsSession(token);
	if (check.session) {
		return check.session;
	}
	if (token) {
		logger.info(CMS_LOG_EVENT.SESSION_REJECTED, {
			...cmsLogFields(context),
			reason: check.rejection,
		});
	}
	throw cmsUnauthorized(CMS_MESSAGE.ERROR.SIGN_IN_REQUIRED);
};

export const cmsSessionState = async (
	request: Request,
): Promise<TCmsAdminState> => {
	const configured = cmsAuthConfigured();
	return {
		configured,
		authenticated:
			configured && Boolean(await verifyCmsSession(cmsRequestCookie(request))),
	};
};

export const getAdminState = async (): Promise<TCmsAdminState> => {
	if (!cmsAuthConfigured()) {
		return { configured: false, authenticated: false };
	}
	const cookie = (await cookies()).get(CMS_COOKIE_NAME)?.value;
	return {
		configured: true,
		authenticated: Boolean(await verifyCmsSession(cookie)),
	};
};
