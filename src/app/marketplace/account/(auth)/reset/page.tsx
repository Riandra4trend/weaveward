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
import { ResetForm } from "../_components/reset-form";

type TResetPageProps = {
	searchParams: TAccountSearchParams;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_RESET,
);

const ResetPage: FC<TResetPageProps> = async (props): Promise<ReactElement> => {
	const token = await searchParamValue(
		props.searchParams,
		MARKETPLACE_ACCOUNT_PARAM.TOKEN,
	);
	return token ? (
		<ResetForm token={token} />
	) : (
		<AuthDone
			title={AUTH.RESET_TITLE}
			body={AUTH.RESET_MISSING}
			linkLabel={AUTH.RESET_REQUEST_NEW}
			href={MARKETPLACE_PATH.ACCOUNT_FORGOT}
			tone={ACCOUNT_TONE.NEGATIVE}
		/>
	);
};

export default ResetPage;
