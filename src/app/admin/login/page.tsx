import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { getAdminState } from "@/lib/cms";
import { ROUTE } from "@/shared/routes";
import { LoginForm } from "./_components/login-form";

const LoginPage: FC = async (): Promise<ReactElement> => {
	await connection();
	const state = await getAdminState();
	if (state.authenticated) {
		redirect(ROUTE.ADMIN);
	}
	return <LoginForm />;
};

export default LoginPage;
