import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { formatMarketplaceDate } from "@/lib/marketplace/email/format";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ACCOUNT_SECTION } from "@/shared/marketplace-routes";
import { PageHeader } from "../../_components/page-header";
import { StatusBadge } from "../../_components/status-badge";
import { ACCOUNT_DOM_ID, ACCOUNT_TONE } from "../../_constants/account-dom";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import { ProfileForm } from "../_components/profile-form";
import { SettingsPanel } from "../_components/settings-panel";
import styles from "../sections.module.css";

const SETTINGS = MARKETPLACE_MESSAGE.ACCOUNT_SETTINGS;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_PROFILE,
);

const ProfilePage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.PROFILE,
	);
	const customer = session.customer;
	const verified = customer.emailVerifiedAt !== null;
	return (
		<>
			<PageHeader
				eyebrow={SETTINGS.PROFILE_EYEBROW}
				title={SETTINGS.PROFILE_TITLE}
				description={SETTINGS.PROFILE_DESCRIPTION}
			/>
			<SettingsPanel
				id={ACCOUNT_DOM_ID.PROFILE_SECTION}
				title={SETTINGS.PROFILE_DETAILS}
				description={SETTINGS.PROFILE_DETAILS_DESCRIPTION}
			>
				<dl className={styles.facts}>
					<div>
						<dt>{SETTINGS.PROFILE_MEMBER_SINCE}</dt>
						<dd>{formatMarketplaceDate(customer.createdAt)}</dd>
					</div>
					<div>
						<dt>{SETTINGS.PROFILE_EMAIL_STATUS}</dt>
						<dd>
							<StatusBadge
								status={{
									label: verified
										? SETTINGS.PROFILE_EMAIL_VERIFIED
										: SETTINGS.PROFILE_EMAIL_UNVERIFIED,
									tone: verified ? ACCOUNT_TONE.POSITIVE : ACCOUNT_TONE.WARNING,
								}}
							/>
						</dd>
					</div>
				</dl>
				<ProfileForm name={customer.name} email={customer.email} />
			</SettingsPanel>
		</>
	);
};

export default ProfilePage;
