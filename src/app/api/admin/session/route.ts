import { cmsAuthConfigured, cmsRequestCookie, verifyCmsSession } from "@/lib/cms-auth";
import { cmsApi, cmsJson } from "@/lib/cms-http";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  return cmsApi(async () => {
    const configured = cmsAuthConfigured();
    return cmsJson({ configured, authenticated: configured && Boolean(await verifyCmsSession(cmsRequestCookie(request))) });
  });
}
