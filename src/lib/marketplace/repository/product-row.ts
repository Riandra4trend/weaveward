import { A } from "@mobily/ts-belt";
import type {
	TAssetStatus,
	TProductSource,
	TProductStatus,
} from "../constants";
import type { TMarketplaceBinding } from "../database/types";
import {
	galleryListSchema,
	labelListSchema,
	paletteListSchema,
	previewListSchema,
} from "../schema/media";
import type { TMarketplaceProduct, TProductInput } from "../schema/product";
import { fromFlag, parseJsonColumn, toFlag } from "./shared";

export type TProductRow = {
	id: string;
	slug: string;
	name: string;
	tagline: string;
	description: string;
	category_slug: string;
	source: TProductSource;
	study_slug: string | null;
	status: TProductStatus;
	featured: number;
	sort_order: number;
	thumbnail: string | null;
	preview_json: string;
	gallery_json: string;
	live_demo_url: string | null;
	figma_url: string | null;
	figma_status: TAssetStatus;
	source_status: TAssetStatus;
	design_object_key: string | null;
	design_file_size: number | null;
	repo_url: string | null;
	source_object_key: string | null;
	source_file_size: number | null;
	stack_json: string;
	tags_json: string;
	palette_json: string;
	review_notes: string;
	popularity: number;
	created_at: number;
	updated_at: number;
	published_at: number | null;
};

export const PRODUCT_WRITE_COLUMN_NAMES: readonly string[] = [
	"slug",
	"name",
	"tagline",
	"description",
	"category_slug",
	"source",
	"study_slug",
	"status",
	"featured",
	"sort_order",
	"thumbnail",
	"preview_json",
	"gallery_json",
	"live_demo_url",
	"figma_url",
	"figma_status",
	"source_status",
	"design_object_key",
	"design_file_size",
	"repo_url",
	"source_object_key",
	"source_file_size",
	"stack_json",
	"tags_json",
	"palette_json",
	"review_notes",
];

const COLUMN_SEPARATOR = ", ";

export const PRODUCT_WRITE_COLUMNS = A.join(
	PRODUCT_WRITE_COLUMN_NAMES,
	COLUMN_SEPARATOR,
);

export const PRODUCT_WRITE_ASSIGNMENTS = A.join(
	A.map(
		PRODUCT_WRITE_COLUMN_NAMES,
		(column: string): string => `${column} = ?`,
	),
	COLUMN_SEPARATOR,
);

export const PRODUCT_WRITE_COLUMN_COUNT = A.length(PRODUCT_WRITE_COLUMN_NAMES);

export const productWriteValues = (
	input: TProductInput,
): TMarketplaceBinding[] => [
	input.slug,
	input.name,
	input.tagline,
	input.description,
	input.categorySlug,
	input.source,
	input.studySlug,
	input.status,
	toFlag(input.featured),
	input.sortOrder,
	input.thumbnail,
	JSON.stringify(input.preview),
	JSON.stringify(input.gallery),
	input.liveDemoUrl,
	input.figmaUrl,
	input.figmaStatus,
	input.sourceStatus,
	input.designObjectKey,
	input.designFileSize,
	input.repoUrl,
	input.sourceObjectKey,
	input.sourceFileSize,
	JSON.stringify(input.stack),
	JSON.stringify(input.tags),
	JSON.stringify(input.palette),
	input.reviewNotes,
];

export const toProduct = (row: TProductRow): TMarketplaceProduct => ({
	id: row.id,
	slug: row.slug,
	name: row.name,
	tagline: row.tagline,
	description: row.description,
	categorySlug: row.category_slug,
	source: row.source,
	studySlug: row.study_slug,
	status: row.status,
	featured: fromFlag(row.featured),
	sortOrder: row.sort_order,
	thumbnail: row.thumbnail,
	preview: parseJsonColumn(previewListSchema, row.preview_json, []),
	gallery: parseJsonColumn(galleryListSchema, row.gallery_json, []),
	liveDemoUrl: row.live_demo_url,
	figmaUrl: row.figma_url,
	figmaStatus: row.figma_status,
	sourceStatus: row.source_status,
	designObjectKey: row.design_object_key,
	designFileSize: row.design_file_size,
	repoUrl: row.repo_url,
	sourceObjectKey: row.source_object_key,
	sourceFileSize: row.source_file_size,
	stack: parseJsonColumn(labelListSchema, row.stack_json, []),
	tags: parseJsonColumn(labelListSchema, row.tags_json, []),
	palette: parseJsonColumn(paletteListSchema, row.palette_json, []),
	reviewNotes: row.review_notes,
	popularity: row.popularity,
	createdAt: row.created_at,
	updatedAt: row.updated_at,
	publishedAt: row.published_at,
});

export const toProductInput = (
	product: TMarketplaceProduct,
): TProductInput => ({
	slug: product.slug,
	name: product.name,
	tagline: product.tagline,
	description: product.description,
	categorySlug: product.categorySlug,
	source: product.source,
	studySlug: product.studySlug,
	status: product.status,
	featured: product.featured,
	sortOrder: product.sortOrder,
	thumbnail: product.thumbnail,
	preview: product.preview,
	gallery: product.gallery,
	liveDemoUrl: product.liveDemoUrl,
	figmaUrl: product.figmaUrl,
	figmaStatus: product.figmaStatus,
	sourceStatus: product.sourceStatus,
	designObjectKey: product.designObjectKey,
	designFileSize: product.designFileSize,
	repoUrl: product.repoUrl,
	sourceObjectKey: product.sourceObjectKey,
	sourceFileSize: product.sourceFileSize,
	stack: product.stack,
	tags: product.tags,
	palette: product.palette,
	reviewNotes: product.reviewNotes,
});
