import { cn } from "@/lib/utils";
import type { FC, ReactElement, Ref } from "react";
import styles from "./rich-text.module.css";

export type THtmlBlockProps = {
	html: string;
	className?: string;
	id?: string;
	ref?: Ref<HTMLDivElement>;
};

export const HtmlBlock: FC<THtmlBlockProps> = (props): ReactElement => (
	<div
		ref={props.ref}
		id={props.id}
		className={cn(styles.richText, props.className)}
		// biome-ignore lint/security/noDangerouslySetInnerHtml: the HTML comes from repository Markdown sanitised by rehype-sanitize in src/lib/markdown
		dangerouslySetInnerHTML={{ __html: props.html }}
	/>
);
