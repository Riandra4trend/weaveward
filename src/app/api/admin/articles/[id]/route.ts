import { deleteCmsArticle, getCmsArticle, saveCmsArticle } from "@/lib/cms";
import { requireCmsAuth } from "@/lib/cms-auth";
import { cmsApi, cmsJson, readCmsJson, requireCmsOrigin } from "@/lib/cms-http";
import { CmsError } from "@/lib/cms-model";
type Context = { params: Promise<{ id: string }> };
export const dynamic = "force-dynamic";
export async function GET(request: Request, context: Context) {
  return cmsApi(async () => { await requireCmsAuth(request); const article = await getCmsArticle((await context.params).id); if (!article) throw new CmsError(404, "Article not found."); return cmsJson({ article }); });
}
export async function PUT(request: Request, context: Context) {
  return cmsApi(async () => { requireCmsOrigin(request); await requireCmsAuth(request); return cmsJson({ article: await saveCmsArticle(await readCmsJson(request), (await context.params).id) }); });
}
export async function DELETE(request: Request, context: Context) {
  return cmsApi(async () => { requireCmsOrigin(request); await requireCmsAuth(request); const body = await readCmsJson(request, 4096) as { version?: unknown }; await deleteCmsArticle((await context.params).id, body?.version); return cmsJson({ deleted: true }); });
}
