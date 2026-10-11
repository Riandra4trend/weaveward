import type { ServiceSlug } from "@/content/types";

// Shapes returned by the data layer (src/lib/data/*). UI components accept these
// types, so both sides can be built independently.

/** Stored status. "Scheduled" is derived: published with a publish date in the future. */
export type ArticleStatus = "draft" | "published";
export type DisplayStatus = "draft" | "scheduled" | "published";

export type CategoryRef = { id: string; name: string; slug: string };
export type Category = CategoryRef & { description: string | null; articleCount?: number };
export type TagRef = { id: string; name: string; slug: string };

export type AuthorRef = {
  id: string;
  name: string;
  title: string | null;
  bio: string | null;
  avatarUrl: string | null;
};

export type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  category: CategoryRef;
  serviceSlug: ServiceSlug;
  publishedAt: Date;
  updatedAt: Date;
  readingMinutes: number;
};

export type ArticleDetail = ArticleSummary & {
  bodyMd: string;
  tags: TagRef[];
  author: AuthorRef;
  ogImageUrl: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  noindex: boolean;
};

/** Everything the admin editor loads and saves. */
export type ArticleEditable = {
  id: string;
  title: string;
  slug: string;
  bodyMd: string;
  excerpt: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  ogImageUrl: string | null;
  categoryId: string;
  tagNames: string[];
  authorId: string;
  serviceSlug: ServiceSlug;
  status: ArticleStatus;
  publishedAt: Date | null;
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  noindex: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type AdminArticleRow = {
  id: string;
  title: string;
  slug: string;
  status: ArticleStatus;
  displayStatus: DisplayStatus;
  publishedAt: Date | null;
  updatedAt: Date;
  category: CategoryRef;
  author: { id: string; name: string };
};

export type ContactPerson = {
  id: string;
  name: string;
  role: string;
  photoUrl: string | null;
  whatsapp: string;
  email: string;
  officeHours: string;
};

export const LEAD_STATUSES = ["new", "contacted", "qualified", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Lead = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  whatsapp: string;
  service: string;
  budget: string | null;
  message: string;
  sourceUrl: string | null;
  utm: Record<string, string> | null;
  status: LeadStatus;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export const USER_ROLES = ["admin", "editor"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
  totpEnabled: boolean;
};

export type AdminUserRow = SessionUser & {
  title: string | null;
  canLogIn: boolean;
  lockedUntil: Date | null;
  lastLoginAt: Date | null;
  createdAt: Date;
};

export type MediaItem = {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  contentType: string;
  size: number;
  createdAt: Date;
  uploadedBy: { id: string; name: string } | null;
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  pageCount: number;
};
