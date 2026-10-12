import { cmsCookieHeader, logoutCms } from "@/lib/cms-auth";
import { cmsApi, cmsJson, requireCmsOrigin } from "@/lib/cms-http";
export async function POST(request: Request) {
  return cmsApi(async () => { requireCmsOrigin(request); await logoutCms(request); return cmsJson({ authenticated: false }, 200, { "Set-Cookie": cmsCookieHeader("", true) }); });
}
