"use client";

import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../../admin.module.css";
import { Wordmark } from "../../_components/wordmark";

export const LoginStory: FC = (): ReactElement => (
	<div className={styles.loginStory}>
		<Wordmark />
		<div>
			<p className={styles.eyebrow}>{CMS_MESSAGE.LOGIN.EYEBROW}</p>
			<h1>
				{CMS_MESSAGE.LOGIN.TITLE_FIRST}
				<br />
				{CMS_MESSAGE.LOGIN.TITLE_SECOND}
			</h1>
			<p>{CMS_MESSAGE.LOGIN.INTRO}</p>
			<div className={styles.storySteps}>
				<span>{CMS_MESSAGE.LOGIN.STEP_WRITE}</span>
				<span>{CMS_MESSAGE.LOGIN.STEP_REVIEW}</span>
				<span>{CMS_MESSAGE.LOGIN.STEP_PUBLISH}</span>
			</div>
		</div>
		<p className={styles.loginFootnote}>{CMS_MESSAGE.LOGIN.FOOTNOTE}</p>
	</div>
);
