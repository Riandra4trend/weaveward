import { redirect } from "next/navigation";
import { type FC, type ReactElement, Suspense } from "react";
import { getAdminState } from "@/lib/cms";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "./admin.module.css";
import { AdminWorkspace } from "./_components/admin-workspace";

const AdminPage: FC = async (): Promise<ReactElement> => {
	const state = await getAdminState();
	if (!state.authenticated) {
		redirect(ROUTE.ADMIN_LOGIN);
	}
	return (
		<Suspense
			fallback={
				<p className={styles.pageFallback}>
					{CMS_MESSAGE.WORKSPACE.OPENING_EDITOR}
				</p>
			}
		>
			<AdminWorkspace />
		</Suspense>
	);
};

export default AdminPage;
