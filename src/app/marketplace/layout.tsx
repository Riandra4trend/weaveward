import type { FC, ReactElement, ReactNode } from "react";
import { MarketplaceNav } from "@/components/marketplace/nav/marketplace-nav";

type TMarketplaceLayoutProps = {
	children: ReactNode;
};

const MarketplaceLayout: FC<TMarketplaceLayoutProps> = (
	props,
): ReactElement => (
	<>
		<MarketplaceNav />
		{props.children}
	</>
);

export default MarketplaceLayout;
