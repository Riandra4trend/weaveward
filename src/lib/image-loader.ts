// next/image loader. Thumbnails and uploads are pre-sized when they are created
// (seed script or the admin's in-browser crop), so instead of resizing on request we
// pick the nearest stored variant: "<name>.webp" is 1200 px wide, with "<name>-800.webp"
// and "<name>-400.webp" beside it. Anything else is served as is.

const VARIANT_SOURCE = /^\/(?:uploads|media)\/.+(?<!-400|-800)\.webp$/;

type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width }: LoaderArgs): string {
  if (!VARIANT_SOURCE.test(src)) {
    // Keep the width in the URL so next/image can tell srcset entries apart.
    return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  }
  if (width <= 400) return src.replace(/\.webp$/, "-400.webp");
  if (width <= 800) return src.replace(/\.webp$/, "-800.webp");
  return src;
}
