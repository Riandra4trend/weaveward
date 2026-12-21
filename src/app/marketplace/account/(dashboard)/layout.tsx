import type { Metadata } from "next";
import type { FC, ReactElement, ReactNode } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { accountMetadata } from "../_utils/account-metadata";
import { currentAccountSession } from "../_utils/account-session";
import { AccountSidebar } from "./_components/account-sidebar";
import { MobileTabBar } from "./_components/mobile-tab-bar";
import { SessionKeepAlive } from "./_components/session-keep-alive";
import { VerifyBanner } from "./_components/verify-banner";
import styles from "./shell.module.css";

type TDashboardLayoutProps = {
	children: ReactNode;
};

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_OVERVIEW,
);

const DashboardLayout: FC<TDashboardLayoutProps> = async (
	props,
): Promise<ReactElement> => {
	const session = await currentAccountSession();
	if (!session) {
		return <>{props.children}</>;
	}
	const customer = session.customer;
	return (
		<div className={styles.page}>
			<div className={`container ${styles.shell}`}>
				<SessionKeepAlive />
				<AccountSidebar name={customer.name} email={customer.email} />
				<div className={styles.content}>
					{customer.emailVerifiedAt === null ? (
						<VerifyBanner email={customer.email} />
					) : null}
					{props.children}
				</div>
			</div>
			<MobileTabBar name={customer.name} email={customer.email} />
		</div>
	);
};

export default DashboardLayout;
