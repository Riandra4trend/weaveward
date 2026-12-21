import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { getCustomerPreferences } from "@/lib/marketplace/auth/preferences";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { formatMarketplaceDate } from "@/lib/marketplace/email/format";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ACCOUNT_SECTION } from "@/shared/marketplace-routes";
import { AccountNotice } from "../../_components/account-notice";
import { PageHeader } from "../../_components/page-header";
import { ACCOUNT_DOM_ID, ACCOUNT_TONE } from "../../_constants/account-dom";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import { DeletionForm } from "../_components/deletion-form";
import { PasswordChangeForm } from "../_components/password-change-form";
import { ProductUpdatesToggle } from "../_components/product-updates-toggle";
import { SettingsPanel } from "../_components/settings-panel";

const SETTINGS = MARKETPLACE_MESSAGE.ACCOUNT_SETTINGS;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_SETTINGS,
);

const SettingsPage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.SETTINGS,
	);
	const preferences = await getCustomerPreferences(
		await marketplaceDatabase(),
		session.customer.id,
	);
	return (
		<>
			<PageHeader
				eyebrow={SETTINGS.SETTINGS_EYEBROW}
				title={SETTINGS.SETTINGS_TITLE}
				description={SETTINGS.SETTINGS_DESCRIPTION}
			/>
			<SettingsPanel
				id={ACCOUNT_DOM_ID.PASSWORD_SECTION}
				title={SETTINGS.PASSWORD_TITLE}
				description={SETTINGS.PASSWORD_DESCRIPTION}
			>
				<PasswordChangeForm />
			</SettingsPanel>
			<SettingsPanel
				id={ACCOUNT_DOM_ID.EMAILS_SECTION}
				title={SETTINGS.EMAILS_TITLE}
				description={SETTINGS.EMAILS_DESCRIPTION}
			>
				<ProductUpdatesToggle enabled={preferences.productUpdates} />
			</SettingsPanel>
			<SettingsPanel
				id={ACCOUNT_DOM_ID.DELETE_SECTION}
				title={SETTINGS.DELETE_TITLE}
				description={SETTINGS.DELETE_DESCRIPTION}
				danger
			>
				{preferences.deletionRequestedAt === null ? (
					<DeletionForm />
				) : (
					<AccountNotice
						notice={{
							message: SETTINGS.DELETE_REQUESTED_BODY(
								formatMarketplaceDate(preferences.deletionRequestedAt),
							),
							tone: ACCOUNT_TONE.WARNING,
						}}
					/>
				)}
			</SettingsPanel>
		</>
	);
};

export default SettingsPage;
