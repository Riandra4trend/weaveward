import type {
	TEntitlementKind,
	TEntitlementStatus,
	TLicenseTier,
	TOrderStatus,
	TPurchaseOption,
} from "../constants";
import type {
	TMarketplaceOrder,
	TMarketplaceOrderItem,
	TMarketplacePaymentEvent,
} from "../schema/order";

export type TAccountOrder = TMarketplaceOrder & {
	items: TMarketplaceOrderItem[];
};

export type TAccountPaymentEvent = Pick<
	TMarketplacePaymentEvent,
	"id" | "transactionStatus" | "paymentType" | "createdAt"
>;

export type TAccountPayment = {
	orderNumber: string;
	status: TOrderStatus;
	totalIdr: number;
	paymentType: string | null;
	paidAt: number | null;
	createdAt: number;
	events: TAccountPaymentEvent[];
};

export type TAccountPurchase = {
	entitlementId: string;
	licenseKey: string;
	kind: TEntitlementKind;
	status: TEntitlementStatus;
	productId: string;
	productName: string;
	productSlug: string;
	thumbnail: string | null;
	figmaUrl: string | null;
	orderNumber: string;
	orderedAt: number;
	option: TPurchaseOption;
	licenseTier: TLicenseTier;
	licenseName: string;
	fileAvailable: boolean;
	fileSize: number | null;
	grantedAt: number | null;
	revokedAt: number | null;
};

export type TAccountLicense = {
	licenseKey: string;
	entitlementId: string;
	tier: TLicenseTier;
	name: string;
	summary: string;
	terms: string;
	productName: string;
	productSlug: string;
	kind: TEntitlementKind;
	orderNumber: string;
	status: TEntitlementStatus;
};

export type TAccountRelease = {
	id: string;
	productName: string;
	productSlug: string;
	version: string;
	notes: string;
	releasedAt: number;
};

export type TAccountOverview = {
	orderCount: number;
	paidOrderCount: number;
	pendingOrderCount: number;
	purchaseCount: number;
	readyDownloadCount: number;
	releaseCount: number;
	recentOrders: TAccountOrder[];
	recentPurchases: TAccountPurchase[];
};
