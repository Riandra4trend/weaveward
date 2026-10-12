import type { Metadata } from "next";
import type { FC, ReactElement, ReactNode } from "react";
import { CMS_MESSAGE } from "@/messages";

type TAdminLayoutProps = {
	children: ReactNode;
};

export const metadata: Metadata = {
	title: CMS_MESSAGE.WORKSPACE.PAGE_TITLE,
	robots: { index: false, follow: false, noarchive: true },
};

const AdminLayout: FC<TAdminLayoutProps> = (props): ReactElement => (
	<>{props.children}</>
);

export default AdminLayout;
