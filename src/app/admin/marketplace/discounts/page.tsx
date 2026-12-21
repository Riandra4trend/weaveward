import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { listDiscounts, type TMarketplaceDiscount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PageHeader } from "../_components/page-header";
import { requireAdminPage } from "../_utils/require-admin";
import { firstParams, type TPageSearchParams } from "../_utils/search-params";
import styles from "../marketplace-admin.module.css";
import { DiscountForm } from "./_components/discount-form";
import { DiscountTable } from "./_components/discount-table";
import { DISCOUNT_EDIT_PARAM, DISCOUNT_FORM_ID } from "./_constants/discount";
import { discountsPath } from "./_utils/discount-view";

type TDiscountsPageProps = {
	searchParams: TPageSearchParams;
};

const COMMERCE = MARKETPLACE_MESSAGE.ADMIN_COMMERCE;
const DM = COMMERCE.DISCOUNTS;
const NEW_FORM_KEY = "new";
const HASH = "#";

export const metadata: Metadata = { title: DM.TITLE };

const DiscountsPage: FC<TDiscountsPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = firstParams(await props.searchParams);
	const discounts = await listDiscounts(db);
	const editing =
		A.find(
			discounts,
			(discount: TMarketplaceDiscount): boolean =>
				discount.id === params[DISCOUNT_EDIT_PARAM],
		) ?? null;
	return (
		<>
			<PageHeader
				eyebrow={COMMERCE.PAGE_TITLE}
				title={DM.TITLE}
				description={DM.DESCRIPTION}
				actions={
					<Link
						className={styles.button}
						href={`${discountsPath()}${HASH}${DISCOUNT_FORM_ID}`}
					>
						{DM.CREATE_TITLE}
					</Link>
				}
			/>
			<div className={styles.split}>
				<section className={styles.stack} aria-label={DM.LIST_TITLE}>
					<h2 className={styles.panelTitle}>{DM.LIST_TITLE}</h2>
					<DiscountTable discounts={discounts} now={Date.now()} />
				</section>
				<DiscountForm key={editing?.id ?? NEW_FORM_KEY} discount={editing} />
			</div>
		</>
	);
};

export default DiscountsPage;
