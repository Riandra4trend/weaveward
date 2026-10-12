import { ROUTE } from "@/shared/routes";
import { usePathname } from "next/navigation";
import { isWithinPath } from "./path-match";

export const useShowsSiteChrome = (): boolean =>
	!isWithinPath(usePathname(), ROUTE.ADMIN);
