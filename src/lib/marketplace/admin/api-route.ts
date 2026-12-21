import { A, S } from "@mobily/ts-belt";
import {
	MARKETPLACE_API_ROUTE,
	marketplaceAdminApiPath,
} from "@/shared/marketplace-routes";

const ADMIN = MARKETPLACE_API_ROUTE.ADMIN;
const SEPARATOR = "/";

export const MARKETPLACE_MEDIA_API_PATH = "/api/marketplace/media";

export const ADMIN_API_SEGMENT = {
	OVERVIEW: "overview",
	PRODUCTS: "products",
	UPLOADS: "uploads",
	RELEASES: "releases",
	CATEGORIES: "categories",
	LICENSES: "licenses",
	ORDERS: "orders",
	REFUND: "refund",
	RESEND: "resend",
	CUSTOMERS: "customers",
	SESSIONS: "sessions",
	ENTITLEMENTS: "entitlements",
	DISCOUNTS: "discounts",
	DELIVERIES: "deliveries",
	RETRY: "retry",
	EMAILS: "emails",
} as const;

export const ADMIN_MARKETPLACE_API_ROUTE = {
	OVERVIEW: `${ADMIN}/overview`,
	PRODUCTS: `${ADMIN}/products`,
	PRODUCT: `${ADMIN}/products/[id]`,
	PRODUCT_UPLOADS: `${ADMIN}/products/[id]/uploads`,
	PRODUCT_RELEASES: `${ADMIN}/products/[id]/releases`,
	PRODUCT_RELEASE: `${ADMIN}/products/[id]/releases/[releaseId]`,
	CATEGORIES: `${ADMIN}/categories`,
	CATEGORY: `${ADMIN}/categories/[slug]`,
	LICENSES: `${ADMIN}/licenses`,
	LICENSE: `${ADMIN}/licenses/[tier]`,
	ORDERS: `${ADMIN}/orders`,
	ORDER: `${ADMIN}/orders/[number]`,
	ORDER_REFUND: `${ADMIN}/orders/[number]/refund`,
	ORDER_RESEND: `${ADMIN}/orders/[number]/resend`,
	CUSTOMERS: `${ADMIN}/customers`,
	CUSTOMER: `${ADMIN}/customers/[id]`,
	CUSTOMER_SESSIONS: `${ADMIN}/customers/[id]/sessions`,
	CUSTOMER_ENTITLEMENT: `${ADMIN}/customers/[id]/entitlements/[entitlementId]`,
	DISCOUNTS: `${ADMIN}/discounts`,
	DISCOUNT: `${ADMIN}/discounts/[id]`,
	DELIVERIES: `${ADMIN}/deliveries`,
	DELIVERY_RETRY: `${ADMIN}/deliveries/[id]/retry`,
	EMAILS: `${ADMIN}/emails`,
	MEDIA: `${MARKETPLACE_MEDIA_API_PATH}/[...key]`,
} as const;

export const ADMIN_UPLOAD_PARAM = {
	KIND: "kind",
	NAME: "name",
} as const;

export const adminApiPath = (...segments: string[]): string =>
	marketplaceAdminApiPath(...segments);

export const adminUploadApiPath = (
	productId: string,
	kind: string,
	fileName: string,
): string =>
	`${adminApiPath(ADMIN_API_SEGMENT.PRODUCTS, productId, ADMIN_API_SEGMENT.UPLOADS)}?${new URLSearchParams(
		{ [ADMIN_UPLOAD_PARAM.KIND]: kind, [ADMIN_UPLOAD_PARAM.NAME]: fileName },
	).toString()}`;

export const marketplaceMediaUrl = (key: string): string =>
	A.join(
		[
			MARKETPLACE_MEDIA_API_PATH,
			...A.map(S.split(key, SEPARATOR), encodeURIComponent),
		],
		SEPARATOR,
	);
