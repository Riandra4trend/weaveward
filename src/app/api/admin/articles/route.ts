import { listCmsArticles, saveCmsArticle } from "@/lib/cms";
import { requireCmsAuth } from "@/lib/cms-auth";
import { cmsApi, cmsJson, readCmsJson, requireCmsOrigin } from "@/lib/cms-http";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  return cmsApi(async () => { await requireCmsAuth(request); return cmsJson({ articles: await listCmsArticles() }); });
}
export async function POST(request: Request) {
  return cmsApi(async () => { requireCmsOrigin(request); await requireCmsAuth(request); return cmsJson({ article: await saveCmsArticle(await readCmsJson(request)) }, 201); });
}
