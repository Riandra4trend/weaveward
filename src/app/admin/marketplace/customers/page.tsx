import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { listCustomers } from "@/lib/marketplace";
import { adminCustomerQuerySchema } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { EmptyState } from "../_components/empty-state";
import { PageHeader } from "../_components/page-header";
import { Pager } from "../_components/pager";
import { requireAdminPage } from "../_utils/require-admin";
import { firstParams, type TPageSearchParams } from "../_utils/search-params";
import { CustomerCards } from "./_components/customer-cards";
import { CustomerFilters } from "./_components/customer-filters";
import { CustomersTable } from "./_components/customers-table";

type TCustomersPageProps = {
	searchParams: TPageSearchParams;
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

const CustomersPage: FC<TCustomersPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = firstParams(await props.searchParams);
	const query = adminCustomerQuerySchema.parse(params);
	const result = await listCustomers(db, query);
	return (
		<>
			<PageHeader
				eyebrow={M.EYEBROW}
				title={M.PAGE_TITLE}
				description={M.PAGE_DESCRIPTION}
			/>
			<CustomerFilters search={query.search} status={query.status ?? ""} />
			{A.isEmpty(result.items) ? (
				<EmptyState title={M.EMPTY_TITLE} description={M.EMPTY_DESCRIPTION} />
			) : (
				<>
					<CustomersTable customers={result.items} />
					<CustomerCards customers={result.items} />
					<Pager
						basePath={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.CUSTOMERS)}
						params={params}
						page={result.page}
						pageSize={result.pageSize}
						total={result.total}
					/>
				</>
			)}
		</>
	);
};

export default CustomersPage;
