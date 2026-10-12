import type { TServiceSlug } from "@/content/types";
import type { TCmsArticleStatus } from "@/lib/cms/constants";

export type TArticleStatus = TCmsArticleStatus;

export const DISPLAY_STATUS = {
	DRAFT: "draft",
	SCHEDULED: "scheduled",
	PUBLISHED: "published",
} as const;

export type TDisplayStatus =
	(typeof DISPLAY_STATUS)[keyof typeof DISPLAY_STATUS];

export const LEAD_STATUS = {
	NEW: "new",
	CONTACTED: "contacted",
	QUALIFIED: "qualified",
	WON: "won",
	LOST: "lost",
} as const;

export type TLeadStatus = (typeof LEAD_STATUS)[keyof typeof LEAD_STATUS];

export const LEAD_STATUSES = [
	LEAD_STATUS.NEW,
	LEAD_STATUS.CONTACTED,
	LEAD_STATUS.QUALIFIED,
	LEAD_STATUS.WON,
	LEAD_STATUS.LOST,
] as const;

export const USER_ROLE = {
	ADMIN: "admin",
	EDITOR: "editor",
} as const;

export type TUserRole = (typeof USER_ROLE)[keyof typeof USER_ROLE];

export const USER_ROLES = [USER_ROLE.ADMIN, USER_ROLE.EDITOR] as const;

export type TReference = {
	id: string;
	name: string;
};

export type TSlugReference = TReference & {
	slug: string;
};

export type TCategoryRef = TSlugReference;

export type TCategory = TCategoryRef & {
	description: string | null;
	articleCount?: number;
};

export type TTagRef = TSlugReference;

export type TAuthorRef = TReference & {
	title: string | null;
	bio: string | null;
	avatarUrl: string | null;
};

export type TArticleSummary = {
	id: string;
	slug: string;
	title: string;
	excerpt: string;
	thumbnailUrl: string;
	thumbnailAlt: string;
	category: TCategoryRef;
	serviceSlug: TServiceSlug;
	publishedAt: Date;
	updatedAt: Date;
	readingMinutes: number;
};

export type TArticleDetail = TArticleSummary & {
	bodyMd: string;
	tags: TTagRef[];
	author: TAuthorRef;
	ogImageUrl: string | null;
	metaTitle: string | null;
	metaDescription: string | null;
	canonicalUrl: string | null;
	noindex: boolean;
};

export type TArticleEditable = {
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
	serviceSlug: TServiceSlug;
	status: TArticleStatus;
	publishedAt: Date | null;
	metaTitle: string | null;
	metaDescription: string | null;
	canonicalUrl: string | null;
	noindex: boolean;
	createdAt: Date;
	updatedAt: Date;
};

export type TAdminArticleRow = {
	id: string;
	title: string;
	slug: string;
	status: TArticleStatus;
	displayStatus: TDisplayStatus;
	publishedAt: Date | null;
	updatedAt: Date;
	category: TCategoryRef;
	author: TReference;
};

export type TContactPerson = TReference & {
	role: string;
	photoUrl: string | null;
	whatsapp: string;
	email: string;
	officeHours: string;
};

export type TLead = {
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
	status: TLeadStatus;
	notes: string | null;
	createdAt: Date;
	updatedAt: Date;
};

export type TSessionUser = TReference & {
	email: string;
	role: TUserRole;
	avatarUrl: string | null;
	totpEnabled: boolean;
};

export type TAdminUserRow = TSessionUser & {
	title: string | null;
	canLogIn: boolean;
	lockedUntil: Date | null;
	lastLoginAt: Date | null;
	createdAt: Date;
};

export type TMediaItem = {
	id: string;
	url: string;
	alt: string;
	width: number;
	height: number;
	contentType: string;
	size: number;
	createdAt: Date;
	uploadedBy: TReference | null;
};

export type TPaginated<T> = {
	items: T[];
	total: number;
	page: number;
	perPage: number;
	pageCount: number;
};
