"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";
import { MARKDOWN_TOOLS, type TMarkdownSnippet } from "../_constants/markdown";

export type TMarkdownToolbarProps = {
	onInsert: (snippet: TMarkdownSnippet) => void;
};

export const MarkdownToolbar: FC<TMarkdownToolbarProps> = (
	props,
): ReactElement => (
	<div
		className={styles.markdownToolbar}
		role="toolbar"
		aria-label={CMS_MESSAGE.EDITOR.TOOLBAR_LABEL}
	>
		{A.map(
			MARKDOWN_TOOLS,
			(tool): ReactElement => (
				<button
					type="button"
					key={tool.label}
					onClick={(): void => props.onInsert(tool.snippet)}
					title={tool.hint}
				>
					{tool.label}
				</button>
			),
		)}
		<span>{CMS_MESSAGE.EDITOR.MARKDOWN}</span>
	</div>
);
