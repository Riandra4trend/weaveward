import { requireCmsAuth } from "@/lib/cms-auth";
import { cmsApi, cmsJson, requireCmsOrigin } from "@/lib/cms-http";
import { uploadCmsMedia } from "@/lib/cms-media";
export async function POST(request: Request) {
  return cmsApi(async () => { requireCmsOrigin(request); await requireCmsAuth(request); return cmsJson(await uploadCmsMedia(request), 201); });
}
