import { NAV_MESSAGE } from "@/messages";
import { usePathname } from "next/navigation";
import {
	type RefObject,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { navItems, type TNavItem } from "./nav-links";

const ESCAPE_KEY = "Escape";
const KEYDOWN_EVENT = "keydown";

export type TSiteHeader = {
	isOpen: boolean;
	items: readonly TNavItem[];
	toggleLabel: string;
	toggleRef: RefObject<HTMLButtonElement | null>;
	navRef: RefObject<HTMLElement | null>;
	toggle: () => void;
	close: () => void;
};

export const useSiteHeader = (): TSiteHeader => {
	const pathname = usePathname();
	const toggleRef = useRef<HTMLButtonElement>(null);
	const navRef = useRef<HTMLElement>(null);
	const [isOpen, setIsOpen] = useState(false);
	const [menuPathname, setMenuPathname] = useState(pathname);

	if (menuPathname !== pathname) {
		setMenuPathname(pathname);
		setIsOpen(false);
	}

	const close = useCallback((): void => setIsOpen(false), []);
	const toggle = useCallback(
		(): void => setIsOpen((open: boolean): boolean => !open),
		[],
	);

	useEffect((): (() => void) | undefined => {
		if (!isOpen) {
			return undefined;
		}
		const closeOnEscape = (event: KeyboardEvent): void => {
			if (event.key !== ESCAPE_KEY) {
				return;
			}
			const focusWasInMenu =
				navRef.current?.contains(document.activeElement) ?? false;
			setIsOpen(false);
			if (focusWasInMenu) {
				toggleRef.current?.focus();
			}
		};
		document.addEventListener(KEYDOWN_EVENT, closeOnEscape);
		return (): void =>
			document.removeEventListener(KEYDOWN_EVENT, closeOnEscape);
	}, [isOpen]);

	return {
		isOpen,
		items: navItems(pathname),
		toggleLabel: isOpen ? NAV_MESSAGE.CLOSE_MENU : NAV_MESSAGE.OPEN_MENU,
		toggleRef,
		navRef,
		toggle,
		close,
	};
};
