import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { accountMetadata } from "../../_utils/account-metadata";
import { ForgotForm } from "../_components/forgot-form";

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_FORGOT,
);

const ForgotPage: FC = (): ReactElement => <ForgotForm />;

export default ForgotPage;
