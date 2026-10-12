"use client";

import { cn } from "@/lib/utils";
import { WORK_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";
import { useReadMore } from "../_hooks/use-read-more";
import styles from "./approach.module.css";
import { HtmlBlock } from "./html-block";

export type TStepBodyProps = {
	id: string;
	html: string;
};

export const StepBody: FC<TStepBodyProps> = (props): ReactElement => {
	const readMore = useReadMore();
	return (
		<>
			<HtmlBlock
				ref={readMore.body}
				id={props.id}
				html={props.html}
				className={cn(styles.stepBody, !readMore.expanded && styles.clamped)}
			/>
			{(readMore.overflowing || readMore.expanded) && (
				<button
					type="button"
					className={styles.readMore}
					aria-expanded={readMore.expanded}
					aria-controls={props.id}
					onClick={readMore.toggle}
				>
					{readMore.expanded ? WORK_MESSAGE.SHOW_LESS : WORK_MESSAGE.READ_MORE}
					<span className={styles.readMoreIcon} aria-hidden />
				</button>
			)}
		</>
	);
};
