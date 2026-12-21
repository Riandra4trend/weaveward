import { JsonLd } from "@/components/json-ld";
import { loadStorefrontLicenses } from "@/lib/marketplace/storefront/loaders";
import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { LicenseComparison } from "./_components/license-comparison";
import { LicenseGuidance } from "./_components/license-guidance";
import { LicenseTiers } from "./_components/license-tiers";
import { LicensesEmpty } from "./_components/licenses-empty";
import { LicensesHero } from "./_components/licenses-hero";
import { licenseViews } from "./_utils/license-view";
import { licensesJsonLd, licensesMetadata } from "./_utils/licenses-seo";

export const metadata: Metadata = licensesMetadata;

const LicensesPage: FC = async (): Promise<ReactElement> => {
	await connection();
	const licenses = licenseViews(await loadStorefrontLicenses());
	return (
		<>
			<JsonLd data={licensesJsonLd()} />
			<LicensesHero />
			{A.isEmpty(licenses) ? (
				<LicensesEmpty />
			) : (
				<>
					<LicenseTiers licenses={licenses} />
					<LicenseComparison licenses={licenses} />
					<LicenseGuidance licenses={licenses} />
				</>
			)}
		</>
	);
};

export default LicensesPage;
