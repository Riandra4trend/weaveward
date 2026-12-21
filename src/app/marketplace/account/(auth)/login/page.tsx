import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_PARAM,
	safeReturnPath,
} from "@/shared/marketplace-account-routes";
import { accountMetadata } from "../../_utils/account-metadata";
import {
	accountNotice,
	searchParamValue,
	type TAccountSearchParams,
} from "../../_utils/account-notice";
import { currentAccountSession } from "../../_utils/account-session";
import { LoginForm } from "../_components/login-form";

type TLoginPageProps = {
	searchParams: TAccountSearchParams;
};

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_LOGIN,
);

const LoginPage: FC<TLoginPageProps> = async (props): Promise<ReactElement> => {
	const returnTo = safeReturnPath(
		await searchParamValue(
			props.searchParams,
			MARKETPLACE_ACCOUNT_PARAM.RETURN_TO,
		),
	);
	if (await currentAccountSession()) {
		redirect(returnTo);
	}
	return (
		<LoginForm
			returnTo={returnTo}
			notice={await accountNotice(props.searchParams)}
		/>
	);
};

export default LoginPage;
