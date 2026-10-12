import { Arrow } from "@/components/arrow";
import { FOOTER_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";

export type TFloatingWhatsappProps = {
	href: string;
};

export const FloatingWhatsapp: FC<TFloatingWhatsappProps> = (
	props,
): ReactElement => (
	<a
		href={props.href}
		className="floating-whatsapp"
		target="_blank"
		rel="noopener noreferrer"
		aria-label={FOOTER_MESSAGE.WHATSAPP_LABEL}
	>
		{FOOTER_MESSAGE.WHATSAPP_CTA} <Arrow />
	</a>
);
