import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal/legal-page";
import { privacyPolicy } from "@/content/legal/privacy";
import { pageAlternates } from "@/lib/seo/alternates";
import { legalJsonLd } from "@/lib/seo/schema/pages";
import { LEGAL_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export const metadata: Metadata = {
	title: LEGAL_MESSAGE.PRIVACY_TITLE,
	description: LEGAL_MESSAGE.PRIVACY_DESCRIPTION,
	alternates: pageAlternates(ROUTE.PRIVACY),
};

const PrivacyPage: FC = (): ReactElement => (
	<>
		<JsonLd
			data={legalJsonLd({
				path: ROUTE.PRIVACY,
				name: LEGAL_MESSAGE.PRIVACY_TITLE,
				description: LEGAL_MESSAGE.PRIVACY_DESCRIPTION,
			})}
		/>
		<LegalPage
			path={ROUTE.PRIVACY}
			eyebrow={LEGAL_MESSAGE.PRIVACY_EYEBROW}
			title={LEGAL_MESSAGE.PRIVACY_TITLE}
			description={LEGAL_MESSAGE.PRIVACY_INTRO}
			policy={privacyPolicy}
		/>
	</>
);

export default PrivacyPage;
