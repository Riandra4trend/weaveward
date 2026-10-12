import "server-only";
import { CmsError, MAX_D1_MEDIA_BYTES, MAX_MEDIA_BYTES, validMediaId, cmsMarkdownUrls, type CmsMedia } from "./cms-model";
import { cmsEnvironment, cmsStore } from "./cms-store";
import { readCmsBytes } from "./cms-http";
import { listPublishedCmsArticles } from "./cms";

export function detectCmsImage(bytes: Uint8Array): CmsMedia["mimeType"] | null {
  if (bytes.length < 20) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const dimensions = (width: number, height: number) => width > 0 && height > 0 && width <= 12_000 && height <= 12_000 && width * height <= 60_000_000;
  if ([137,80,78,71,13,10,26,10].every((byte, index) => bytes[index] === byte)) {
    if (bytes.length < 45 || view.getUint32(8) !== 13 || String.fromCharCode(...bytes.slice(12,16)) !== "IHDR" || !dimensions(view.getUint32(16), view.getUint32(20))) return null;
    let offset = 8; let imageData = false;
    while (offset + 12 <= bytes.length) {
      const length = view.getUint32(offset); const kind = String.fromCharCode(...bytes.slice(offset + 4, offset + 8));
      if (offset + length + 12 > bytes.length) return null;
      if (kind === "IDAT") imageData = true;
      if (kind === "IEND") return length === 0 && offset + 12 === bytes.length && imageData ? "image/png" : null;
      offset += length + 12;
    }
    return null;
  }
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 && bytes[bytes.length - 2] === 255 && bytes[bytes.length - 1] === 217) {
    let offset = 2; let frame = false;
    while (offset + 4 < bytes.length) {
      if (bytes[offset++] !== 255) return null;
      while (bytes[offset] === 255) offset++;
      const marker = bytes[offset++];
      if (marker === 218) return frame ? "image/jpeg" : null;
      if (marker === 217 || offset + 2 > bytes.length) return null;
      const length = view.getUint16(offset); if (length < 2 || offset + length > bytes.length) return null;
      if ([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)) {
        if (length < 8 || !dimensions(view.getUint16(offset + 5), view.getUint16(offset + 3))) return null;
        frame = true;
      }
      offset += length;
    }
    return null;
  }
  if (String.fromCharCode(...bytes.slice(0,4)) === "RIFF" && String.fromCharCode(...bytes.slice(8,12)) === "WEBP" && view.getUint32(4, true) === bytes.length - 8) {
    const kind = String.fromCharCode(...bytes.slice(12,16)); const length = view.getUint32(16, true);
    if (!length || length + 20 > bytes.length || !["VP8 ","VP8L","VP8X"].includes(kind)) return null;
    if (kind === "VP8X") {
      if (length < 10 || bytes.length < 30) return null;
      const width = 1 + bytes[24] + (bytes[25] << 8) + (bytes[26] << 16); const height = 1 + bytes[27] + (bytes[28] << 8) + (bytes[29] << 16);
      if (!dimensions(width, height)) return null;
    }
    return "image/webp";
  }
  return null;
}
export async function uploadCmsMedia(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) throw new CmsError(415, "Upload a PNG, JPEG or WebP image using multipart form data.");
  const { env } = cmsEnvironment(); const max = env.LEADS_DB ? MAX_D1_MEDIA_BYTES : MAX_MEDIA_BYTES;
  const bytes = await readCmsBytes(request, max + 65_536);
  let form: FormData;
  try { form = await new Request(request.url, { method: "POST", headers: { "Content-Type": request.headers.get("content-type")! }, body: bytes }).formData(); }
  catch { throw new CmsError(400, "The image upload could not be read."); }
  const file = form.get("file");
  if (!(file instanceof File) || form.getAll("file").length !== 1) throw new CmsError(400, "Choose one image file.");
  if (file.size > max) throw new CmsError(413, `This host accepts images up to ${env.LEADS_DB ? "1.9 MB" : "5 MB"}. Choose a smaller image.`);
  const image = new Uint8Array(await file.arrayBuffer()); const mimeType = detectCmsImage(image);
  if (!mimeType || !["image/png","image/jpeg","image/webp"].includes(file.type) || file.type !== mimeType) throw new CmsError(400, "The file is not a valid PNG, JPEG or WebP image. SVG and HTML are not supported.");
  const media: CmsMedia = { id: crypto.randomUUID(), bytes: image, mimeType, createdAt: new Date().toISOString() };
  await cmsStore().saveMedia(media);
  return { id: media.id, url: `/api/cms-media/${media.id}`, mimeType, maxBytes: max };
}
export async function getCmsMedia(id: string, authenticated: boolean) {
  if (!validMediaId(id)) return null;
  if (!authenticated) {
    const url = `/api/cms-media/${id}`;
    if (!(await listPublishedCmsArticles()).some(article => article.thumbnail === url || cmsMarkdownUrls(article.bodyMarkdown).includes(url))) return null;
  }
  return cmsStore().getMedia(id);
}
