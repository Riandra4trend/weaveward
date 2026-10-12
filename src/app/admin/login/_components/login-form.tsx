"use client";

import type { FC, ReactElement } from "react";
import styles from "../../admin.module.css";
import { useLoginForm } from "../_hooks/use-login-form";
import { LoginCard } from "./login-card";
import { LoginStory } from "./login-story";

export const LoginForm: FC = (): ReactElement => {
	const form = useLoginForm();
	return (
		<div className={styles.loginPage}>
			<LoginStory />
			<div className={styles.loginArea}>
				<LoginCard form={form} />
			</div>
		</div>
	);
};
