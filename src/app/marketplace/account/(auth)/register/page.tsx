import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { accountMetadata } from "../../_utils/account-metadata";
import { RegisterForm } from "../_components/register-form";

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_REGISTER,
);

const RegisterPage: FC = (): ReactElement => <RegisterForm />;

export default RegisterPage;
