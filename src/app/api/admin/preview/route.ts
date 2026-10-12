import { requireCmsAuth } from "@/lib/cms-auth";
import { cmsApi, cmsJson, readCmsJson, requireCmsOrigin } from "@/lib/cms-http";
import { CmsError, validateCmsMarkdown } from "@/lib/cms-model";
import { renderMarkdown } from "@/lib/markdown/render";
export async function POST(request: Request) {
  return cmsApi(async () => {
    requireCmsOrigin(request); await requireCmsAuth(request);
    const body = await readCmsJson(request) as { bodyMarkdown?: unknown };
    if (!body || typeof body.bodyMarkdown !== "string" || body.bodyMarkdown.length > 150_000) throw new CmsError(400, "Enter article Markdown to preview.");
    validateCmsMarkdown(body.bodyMarkdown); const { html, toc } = await renderMarkdown(body.bodyMarkdown);
    return cmsJson({ html, toc });
  });
}
