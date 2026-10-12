import { cmsRequestCookie, verifyCmsSession } from "@/lib/cms-auth";
import { cmsApi, cmsJson, cmsPrivateHeaders } from "@/lib/cms-http";
import { getCmsMedia } from "@/lib/cms-media";
type Context = { params: Promise<{ id: string }> };
export const dynamic = "force-dynamic";
export async function GET(request: Request, context: Context) {
  return cmsApi(async () => {
    const authenticated = Boolean(await verifyCmsSession(cmsRequestCookie(request)));
    const media = await getCmsMedia((await context.params).id, authenticated);
    if (!media) return cmsJson({ error: "Image not found." }, 404);
    const visibilityHeaders = authenticated ? cmsPrivateHeaders : { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", Vary: "Cookie" };
    return new Response(media.bytes.slice().buffer as ArrayBuffer, { headers: { ...visibilityHeaders, "Content-Type": media.mimeType, "Content-Length": String(media.bytes.length), "Content-Disposition": "inline" } });
  });
}
