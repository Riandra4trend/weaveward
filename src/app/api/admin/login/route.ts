import { cmsCookieHeader, loginCms } from "@/lib/cms-auth";
import { cmsApi, cmsJson, readCmsJson, requireCmsOrigin } from "@/lib/cms-http";
import { CmsError } from "@/lib/cms-model";
export async function POST(request: Request) {
  return cmsApi(async () => {
    requireCmsOrigin(request);
    const body = await readCmsJson(request, 4096) as { password?: unknown };
    if (!body || typeof body.password !== "string" || body.password.length < 1 || body.password.length > 256) throw new CmsError(400, "Enter your owner password.");
    const session = await loginCms(request, body.password);
    return cmsJson({ authenticated: true, expiresAt: session.expiresAt }, 200, { "Set-Cookie": cmsCookieHeader(session.token) });
  });
}
