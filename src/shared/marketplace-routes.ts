import { A, D } from "@mobily/ts-belt";

export const MARKETPLACE_PATH = {
	ROOT: "/marketplace",
	CATALOG: "/marketplace/catalog",
	LICENSES: "/marketplace/licenses",
	CART: "/marketplace/cart",
	CHECKOUT: "/marketplace/checkout",
	ORDERS: "/marketplace/orders",
	ACCOUNT: "/marketplace/account",
	ACCOUNT_LOGIN: "/marketplace/account/login",
	ACCOUNT_REGISTER: "/marketplace/account/register",
	ACCOUNT_VERIFY: "/marketplace/account/verify",
	ACCOUNT_FORGOT: "/marketplace/account/forgot",
	ACCOUNT_RESET: "/marketplace/account/reset",
	ADMIN: "/admin/marketplace",
	API: "/api/marketplace",
} as const;

export const MARKETPLACE_PRODUCTS_SEGMENT = "products";

const NEW_SEGMENT = "new";
const SYNC_SEGMENT = "sync";
const ORDERS_SEGMENT = "orders";
const DOWNLOADS_SEGMENT = "downloads";
const ADMIN_SEGMENT = "admin";
const SEPARATOR = "/";
const QUERY_SEPARATOR = "?";

export const marketplaceProductPath = (slug: string): string =>
	`${MARKETPLACE_PATH.ROOT}/${MARKETPLACE_PRODUCTS_SEGMENT}/${encodeURIComponent(slug)}`;

export const marketplaceOrderPath = (orderNumber: string): string =>
	`${MARKETPLACE_PATH.ORDERS}/${encodeURIComponent(orderNumber)}`;

export const MARKETPLACE_ACCOUNT_SECTION = {
	OVERVIEW: "",
	ORDERS: "orders",
	PAYMENTS: "payments",
	PURCHASES: "purchases",
	DOWNLOADS: "downloads",
	RECEIPTS: "receipts",
	LICENSES: "licenses",
	UPDATES: "updates",
	PROFILE: "profile",
	SETTINGS: "settings",
} as const;

export type TMarketplaceAccountSection =
	(typeof MARKETPLACE_ACCOUNT_SECTION)[keyof typeof MARKETPLACE_ACCOUNT_SECTION];

const sectionPath = (base: string, section: string): string =>
	section === MARKETPLACE_ACCOUNT_SECTION.OVERVIEW
		? base
		: `${base}/${section}`;

export const marketplaceAccountPath = (
	section: TMarketplaceAccountSection,
): string => sectionPath(MARKETPLACE_PATH.ACCOUNT, section);

export const MARKETPLACE_CATALOG_PARAM = {
	QUERY: "q",
	FILTER: "filter",
	CATEGORY: "category",
	MIN_PRICE: "min",
	MAX_PRICE: "max",
	SORT: "sort",
	PAGE: "page",
} as const;

export type TMarketplaceCatalogParam =
	(typeof MARKETPLACE_CATALOG_PARAM)[keyof typeof MARKETPLACE_CATALOG_PARAM];

export type TMarketplaceCatalogParams = Partial<
	Record<TMarketplaceCatalogParam, string>
>;

export const marketplaceCatalogPath = (
	params: TMarketplaceCatalogParams,
): string => {
	const query = new URLSearchParams(
		D.filter(
			params as Record<string, string | undefined>,
			(value: string | undefined): boolean => value !== undefined,
		) as Record<string, string>,
	).toString();
	return query
		? `${MARKETPLACE_PATH.CATALOG}${QUERY_SEPARATOR}${query}`
		: MARKETPLACE_PATH.CATALOG;
};

export const ADMIN_MARKETPLACE_SECTION = {
	OVERVIEW: "",
	PRODUCTS: "products",
	CATEGORIES: "categories",
	ORDERS: "orders",
	CUSTOMERS: "customers",
	DISCOUNTS: "discounts",
	DELIVERIES: "deliveries",
	LICENSES: "licenses",
} as const;

export type TAdminMarketplaceSection =
	(typeof ADMIN_MARKETPLACE_SECTION)[keyof typeof ADMIN_MARKETPLACE_SECTION];

export const adminMarketplacePath = (
	section: TAdminMarketplaceSection,
): string => sectionPath(MARKETPLACE_PATH.ADMIN, section);

export const adminMarketplaceNewProductPath = (): string =>
	`${adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.PRODUCTS)}/${NEW_SEGMENT}`;

export const adminMarketplaceProductPath = (id: string): string =>
	`${adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.PRODUCTS)}/${encodeURIComponent(id)}`;

export const adminMarketplaceOrderPath = (orderNumber: string): string =>
	`${adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.ORDERS)}/${encodeURIComponent(orderNumber)}`;

export const adminMarketplaceCustomerPath = (id: string): string =>
	`${adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.CUSTOMERS)}/${encodeURIComponent(id)}`;

export const MARKETPLACE_API_ROUTE = {
	PRODUCTS: "/api/marketplace/products",
	QUOTE: "/api/marketplace/checkout/quote",
	CHECKOUT: "/api/marketplace/checkout",
	DISCOUNT_VALIDATE: "/api/marketplace/discounts/validate",
	ORDER: "/api/marketplace/orders/[number]",
	ORDER_SYNC: "/api/marketplace/orders/[number]/sync",
	PAYMENT_NOTIFICATION: "/api/marketplace/payments/midtrans/notification",
	AUTH_REGISTER: "/api/marketplace/auth/register",
	AUTH_LOGIN: "/api/marketplace/auth/login",
	AUTH_LOGOUT: "/api/marketplace/auth/logout",
	AUTH_VERIFY: "/api/marketplace/auth/verify",
	AUTH_FORGOT: "/api/marketplace/auth/forgot",
	AUTH_RESET: "/api/marketplace/auth/reset",
	AUTH_SESSION: "/api/marketplace/auth/session",
	ACCOUNT_PROFILE: "/api/marketplace/account/profile",
	ACCOUNT_PASSWORD: "/api/marketplace/account/password",
	ADMIN: "/api/marketplace/admin",
} as const;

export type TMarketplaceApiRoute =
	(typeof MARKETPLACE_API_ROUTE)[keyof typeof MARKETPLACE_API_ROUTE];

export const marketplaceOrderSyncApiPath = (orderNumber: string): string =>
	`${MARKETPLACE_PATH.API}/${ORDERS_SEGMENT}/${encodeURIComponent(orderNumber)}/${SYNC_SEGMENT}`;

export const marketplaceOrderApiPath = (orderNumber: string): string =>
	`${MARKETPLACE_PATH.API}/${ORDERS_SEGMENT}/${encodeURIComponent(orderNumber)}`;

export const MARKETPLACE_ORDER_PARAM = {
	ACCESS: "access",
} as const;

export const MARKETPLACE_CHECKOUT_PARAM = {
	DISCOUNT: "discount",
} as const;

export const marketplaceCheckoutPath = (discountCode: string | null): string =>
	discountCode
		? `${MARKETPLACE_PATH.CHECKOUT}${QUERY_SEPARATOR}${new URLSearchParams({ [MARKETPLACE_CHECKOUT_PARAM.DISCOUNT]: discountCode }).toString()}`
		: MARKETPLACE_PATH.CHECKOUT;

export const withOrderAccess = (
	path: string,
	accessToken: string | null,
): string =>
	accessToken
		? `${path}${QUERY_SEPARATOR}${new URLSearchParams({ [MARKETPLACE_ORDER_PARAM.ACCESS]: accessToken }).toString()}`
		: path;

export const marketplaceDownloadApiPath = (token: string): string =>
	`${MARKETPLACE_PATH.API}/${DOWNLOADS_SEGMENT}/${encodeURIComponent(token)}`;

export const marketplaceAdminApiPath = (...segments: string[]): string =>
	A.join(
		[
			MARKETPLACE_PATH.API,
			ADMIN_SEGMENT,
			...A.map(segments, encodeURIComponent),
		],
		SEPARATOR,
	);
