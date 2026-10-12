import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal/legal-page";
import { termsOfUse } from "@/content/legal/terms";
import { pageAlternates } from "@/lib/seo/alternates";
import { legalJsonLd } from "@/lib/seo/schema/pages";
import { LEGAL_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export const metadata: Metadata = {
	title: LEGAL_MESSAGE.TERMS_TITLE,
	description: LEGAL_MESSAGE.TERMS_DESCRIPTION,
	alternates: pageAlternates(ROUTE.TERMS),
};

const TermsPage: FC = (): ReactElement => (
	<>
		<JsonLd
			data={legalJsonLd({
				path: ROUTE.TERMS,
				name: LEGAL_MESSAGE.TERMS_TITLE,
				description: LEGAL_MESSAGE.TERMS_DESCRIPTION,
			})}
		/>
		<LegalPage
			path={ROUTE.TERMS}
			eyebrow={LEGAL_MESSAGE.TERMS_EYEBROW}
			title={LEGAL_MESSAGE.TERMS_TITLE}
			description={LEGAL_MESSAGE.TERMS_INTRO}
			policy={termsOfUse}
		/>
	</>
);

export default TermsPage;
