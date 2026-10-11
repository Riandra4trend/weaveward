import { unified, type Plugin } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize, { defaultSchema, type Options as SanitizeOptions } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { VFile } from "vfile";
import { toString as hastToString } from "hast-util-to-string";
import { toString as mdastToString } from "mdast-util-to-string";
import type { Element, ElementContent, Root as HastRoot, RootContent } from "hast";
import type { Root as MdastRoot } from "mdast";

export type TocItem = { id: string; text: string };
export type FaqItem = { question: string; answer: string };
export type RenderedMarkdown = {
  html: string;
  toc: TocItem[];
  faq: FaqItem[];
  words: number;
  readingMinutes: number;
};

export type RenderOptions = {
  /** Absolute origin of the site, used to tell internal links from external ones. */
  siteUrl?: string;
};

const WORDS_PER_MINUTE = 220;
const FAQ_HEADINGS = new Set(["faq", "faqs", "frequently asked questions"]);
// Uploaded images carry their size in the file name: /media/2026/10/ab12cd-1600x900.webp
const SIZE_IN_NAME = /-(\d{2,5})x(\d{2,5})\.(?:webp|avif|png|jpe?g|gif)$/i;
// Article thumbnails are always cropped to 1200 x 630.
const THUMBNAIL = /^\/uploads\/[^/]+\.webp$/i;

// Raw HTML is never passed through (remark-rehype drops it), so this schema only
// has to guard what Markdown itself can produce, such as javascript: URLs.
const schema: SanitizeOptions = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [["className", /^language-[\w+-]+$/]],
  },
};

type Data = { toc: TocItem[]; faq: FaqItem[] };

function isElement(node: RootContent | ElementContent | undefined, tag?: string): node is Element {
  return !!node && node.type === "element" && (!tag || node.tagName === tag);
}

function isBlank(node: RootContent | ElementContent): boolean {
  return node.type === "text" && node.value.trim() === "";
}

function el(tagName: string, properties: Element["properties"], children: ElementContent[]): Element {
  return { type: "element", tagName, properties, children };
}

/** Collects the table of contents and turns the "## FAQ" section into native accordions. */
const rehypeArticleStructure: Plugin<[], HastRoot> = () => (tree, file) => {
  const data = file.data as Partial<Data>;
  const toc: TocItem[] = [];
  const faq: FaqItem[] = [];

  for (const node of tree.children) {
    if (isElement(node, "h2")) {
      const id = String(node.properties?.id ?? "");
      if (id) toc.push({ id, text: hastToString(node).trim() });
    }
  }

  const faqIndex = tree.children.findIndex(
    (node) => isElement(node, "h2") && FAQ_HEADINGS.has(hastToString(node).trim().toLowerCase()),
  );
  if (faqIndex !== -1) {
    const heading = tree.children[faqIndex] as Element;
    let end = faqIndex + 1;
    while (end < tree.children.length && !isElement(tree.children[end], "h2")) end++;
    const section = tree.children.slice(faqIndex + 1, end).filter((n) => !isBlank(n));

    const items: Element[] = [];
    let current: { question: Element; answer: ElementContent[] } | null = null;
    const flush = () => {
      if (!current) return;
      const question = hastToString(current.question).trim();
      const answerNode = el("div", { className: ["faq-answer"] }, current.answer);
      faq.push({ question, answer: hastToString(answerNode).replace(/\s+/g, " ").trim() });
      items.push(
        el("details", { className: ["faq-item"] }, [
          el("summary", {}, [{ type: "text", value: question }]),
          answerNode,
        ]),
      );
      current = null;
    };
    const intro: ElementContent[] = [];
    for (const node of section) {
      if (isElement(node, "h3")) {
        flush();
        current = { question: node, answer: [] };
      } else if (current) {
        current.answer.push(node as ElementContent);
      } else {
        intro.push(node as ElementContent);
      }
    }
    flush();

    if (items.length > 0) {
      const id = String(heading.properties?.id ?? "faq");
      const wrapped = el("section", { className: ["faq"], ariaLabelledBy: [id] }, [
        heading,
        ...intro,
        el("div", { className: ["faq-list"] }, items),
      ]);
      tree.children.splice(faqIndex, end - faqIndex, wrapped);
    }
  }

  data.toc = toc;
  data.faq = faq;
};

/** Lazy images with intrinsic sizes, figures with captions, scrollable tables, safe external links. */
const rehypeEnhance: Plugin<[RenderOptions?], HastRoot> = (options) => (tree) => {
  const siteHost = (() => {
    try {
      return options?.siteUrl ? new URL(options.siteUrl).host : null;
    } catch {
      return null;
    }
  })();

  const visit = (parent: HastRoot | Element) => {
    parent.children.forEach((node, index) => {
      if (!isElement(node)) return;

      if (node.tagName === "img") {
        const src = String(node.properties?.src ?? "");
        const size = src.match(SIZE_IN_NAME);
        node.properties = {
          ...node.properties,
          loading: "lazy",
          decoding: "async",
          ...(size ? { width: Number(size[1]), height: Number(size[2]) } : {}),
          ...(!size && THUMBNAIL.test(src) ? { width: 1200, height: 630 } : {}),
        };
      }

      // A paragraph that only holds an image becomes a figure; the title becomes the caption.
      if (node.tagName === "p") {
        const meaningful = node.children.filter((c) => !isBlank(c));
        const only = meaningful[0];
        if (meaningful.length === 1 && isElement(only, "img")) {
          const title = only.properties?.title ? String(only.properties.title) : "";
          const children: ElementContent[] = [only];
          if (title) children.push(el("figcaption", {}, [{ type: "text", value: title }]));
          parent.children[index] = el("figure", {}, children);
          visit(parent.children[index] as Element);
          return;
        }
      }

      if (node.tagName === "table") {
        parent.children[index] = el(
          "div",
          { className: ["table-wrap"], tabIndex: 0, role: "region", ariaLabel: "Scrollable table" },
          [node],
        );
        return;
      }

      if (node.tagName === "a") {
        const href = String(node.properties?.href ?? "");
        if (/^https?:\/\//i.test(href)) {
          let external = true;
          try {
            external = new URL(href).host !== siteHost;
          } catch {
            external = true;
          }
          if (external) {
            node.properties = { ...node.properties, target: "_blank", rel: ["noopener", "noreferrer"] };
          }
        }
      }

      visit(node);
    });
  };
  visit(tree);
};

function countWords(md: MdastRoot): number {
  return mdastToString(md)
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/**
 * Renders GitHub-flavoured Markdown to safe HTML. Runs on the server (article pages,
 * imports) and in the browser (admin live preview), so it must stay free of Node APIs.
 */
export async function renderMarkdown(markdown: string, options: RenderOptions = {}): Promise<RenderedMarkdown> {
  const parser = unified().use(remarkParse).use(remarkGfm);
  const mdast = parser.parse(markdown);
  const words = countWords(mdast);

  const processor = unified()
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSanitize, schema)
    .use(rehypeSlug)
    .use(rehypeArticleStructure)
    .use(rehypeEnhance, options)
    .use(rehypeHighlight, { detect: false, plainText: ["txt", "text", "plain"] })
    .use(rehypeStringify);

  const file = new VFile();
  const hast = (await processor.run(mdast, file)) as HastRoot;
  const html = processor.stringify(hast, file);
  const data = file.data as Partial<Data>;

  return {
    html: String(html),
    toc: data.toc ?? [],
    faq: data.faq ?? [],
    words,
    readingMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
  };
}
