import type { Metadata } from "next";
import type { FC, ReactElement, ReactNode } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { AdminShell } from "./_components/admin-shell";
import { requireAdminPage } from "./_utils/require-admin";

type TMarketplaceAdminLayoutProps = {
	children: ReactNode;
};

export const metadata: Metadata = {
	title: MARKETPLACE_MESSAGE.ADMIN.PAGE_TITLE,
	robots: { index: false, follow: false, noarchive: true },
};

const MarketplaceAdminLayout: FC<TMarketplaceAdminLayoutProps> = async (
	props,
): Promise<ReactElement> => {
	await requireAdminPage();
	return <AdminShell>{props.children}</AdminShell>;
};

export default MarketplaceAdminLayout;
