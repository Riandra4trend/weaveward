import { absoluteUrl, site } from "@/content/site";

// Page-level JSON-LD. The organisation and website are declared once in the
// root layout; every page node references them by @id instead of repeating them.
const home = absoluteUrl("/");
export const organizationId = `${home}#organization`;
export const websiteId = `${home}#website`;

type JsonLd = Record<string, unknown>;
type PageType = "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";

export function graph(...nodes: JsonLd[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function webPage(path: string, { type = "WebPage", name, description, about, breadcrumb = true, image, mainEntity }: { type?: PageType; name: string; description: string; about?: JsonLd; breadcrumb?: boolean; image?: string; mainEntity?: JsonLd }) {
  const url = absoluteUrl(path);
  return {
    "@type": type, "@id": `${url}#webpage`, url, name, description, inLanguage: site.locale,
    isPartOf: { "@id": websiteId }, publisher: { "@id": organizationId },
    ...(about ? { about } : {}),
    ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image) } } : {}),
    ...(mainEntity ? { mainEntity } : {}),
  };
}

export function itemList(path: string, items: { path: string; name: string }[]) {
  return { "@type": "ItemList", "@id": `${absoluteUrl(path)}#itemlist`, numberOfItems: items.length, itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, url: absoluteUrl(item.path), name: item.name })) };
}
