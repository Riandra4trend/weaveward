import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ACCOUNT_PARAM } from "@/shared/marketplace-account-routes";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { ACCOUNT_TONE } from "../../_constants/account-dom";
import { accountMetadata } from "../../_utils/account-metadata";
import {
	searchParamValue,
	type TAccountSearchParams,
} from "../../_utils/account-notice";
import { AuthDone } from "../_components/auth-done";
import { VerifyEmail } from "../_components/verify-email";

type TVerifyPageProps = {
	searchParams: TAccountSearchParams;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_VERIFY,
);

const VerifyPage: FC<TVerifyPageProps> = async (
	props,
): Promise<ReactElement> => {
	const token = await searchParamValue(
		props.searchParams,
		MARKETPLACE_ACCOUNT_PARAM.TOKEN,
	);
	return token ? (
		<VerifyEmail token={token} />
	) : (
		<AuthDone
			title={AUTH.VERIFY_FAILED_TITLE}
			body={AUTH.VERIFY_MISSING}
			linkLabel={AUTH.BACK_TO_LOGIN}
			href={MARKETPLACE_PATH.ACCOUNT_LOGIN}
			tone={ACCOUNT_TONE.NEGATIVE}
		/>
	);
};

export default VerifyPage;
