import {
	ORDER_STATUS,
	PURCHASE_OPTION,
	type TPurchaseOption,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { listOrderEntitlements } from "../repository/entitlements";
import { insertCustomer } from "../repository/fulfilment-fixtures";
import type { TMarketplaceEntitlement } from "../schema/fulfilment";
import type { TMarketplaceOrder } from "../schema/order";
import type { TMarketplaceProduct } from "../schema/product";
import type { TMarketplaceFileStorage } from "../storage/types";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import type { TFulfilmentDeps } from "./deps";
import { handleStatusChange } from "./status-change";
import {
	createTestOrder,
	recordingMailer,
	seedFileProduct,
	type TRecordingMailer,
	type TTestProductFiles,
	testDeps,
	testStorage,
} from "./test-support";

export type TPaidOrderScenario = {
	db: TMarketplaceDatabase;
	storage: TMarketplaceFileStorage;
	mailer: TRecordingMailer;
	order: TMarketplaceOrder;
	deps: TFulfilmentDeps;
};

export type TGrantedScenario = {
	db: TMarketplaceDatabase;
	storage: TMarketplaceFileStorage;
	product: TMarketplaceProduct;
	ownerId: string;
	otherId: string;
	entitlement: TMarketplaceEntitlement;
};

export const SMALL_FILES: TTestProductFiles = {
	designBytes: 1000,
	sourceBytes: 2000,
	uploadDesign: true,
	uploadSource: true,
};

export const TEST_BUYER = "buyer@example.com";

const OWNER_EMAIL = "owner-buyer@example.com";
const OTHER_EMAIL = "someone-else@example.com";
const PRODUCT_SLUG = "atlas";

export const paidOrderScenario = async (
	files: TTestProductFiles,
	option: TPurchaseOption,
	paid: boolean,
): Promise<TPaidOrderScenario> => {
	const db = await openMarketplaceTestDatabase();
	const storage = await testStorage();
	const mailer = recordingMailer();
	const product = await seedFileProduct(db, storage, PRODUCT_SLUG, files);
	const order = await createTestOrder(
		db,
		product,
		option,
		TEST_BUYER,
		null,
		paid,
	);
	return { db, storage, mailer, order, deps: testDeps(db, storage, mailer) };
};

export const grantedDesignScenario = async (): Promise<TGrantedScenario> => {
	const db = await openMarketplaceTestDatabase();
	const storage = await testStorage();
	const product = await seedFileProduct(db, storage, PRODUCT_SLUG, {
		...SMALL_FILES,
		sourceBytes: null,
		uploadSource: false,
	});
	const ownerId = await insertCustomer(db, OWNER_EMAIL);
	const otherId = await insertCustomer(db, OTHER_EMAIL);
	const order = await createTestOrder(
		db,
		product,
		PURCHASE_OPTION.DESIGN,
		OWNER_EMAIL,
		ownerId,
		true,
	);
	await handleStatusChange(
		testDeps(db, storage, recordingMailer()),
		order.id,
		ORDER_STATUS.PENDING,
		TEST_NOW,
	);
	const [entitlement] = await listOrderEntitlements(db, order.id);
	return {
		db,
		storage,
		product,
		ownerId,
		otherId,
		entitlement: entitlement as TMarketplaceEntitlement,
	};
};
