import { redirect } from "next/navigation";
import type { FC, ReactElement } from "react";
import {
	MARKETPLACE_ACCOUNT_PARAM,
	marketplaceNoticePath,
	type TMarketplaceAccountNotice,
} from "@/shared/marketplace-account-routes";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import {
	searchParamValue,
	type TAccountSearchParams,
} from "../../_utils/account-notice";

type TDownloadsPageProps = {
	searchParams: TAccountSearchParams;
};

const DownloadsPage: FC<TDownloadsPageProps> = async (
	props,
): Promise<ReactElement> => {
	const purchasesPath = marketplaceAccountPath(
		MARKETPLACE_ACCOUNT_SECTION.PURCHASES,
	);
	const notice = await searchParamValue(
		props.searchParams,
		MARKETPLACE_ACCOUNT_PARAM.NOTICE,
	);
	redirect(
		notice === null
			? purchasesPath
			: marketplaceNoticePath(
					purchasesPath,
					notice as TMarketplaceAccountNotice,
				),
	);
};

export default DownloadsPage;
