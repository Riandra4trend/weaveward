import { CAPABILITY_KEY } from "../../_constants/capabilities";
import type { THeroScenes } from "./hero-stage";
import { SceneAi } from "./scenes/scene-ai";
import { SceneAutomation } from "./scenes/scene-automation";
import { SceneComputerVision } from "./scenes/scene-computer-vision";
import { SceneIot } from "./scenes/scene-iot";
import { SceneMobileApps } from "./scenes/scene-mobile-apps";
import { SceneWebApps } from "./scenes/scene-web-apps";

export const heroScenes = (): THeroScenes => ({
	[CAPABILITY_KEY.AI]: <SceneAi />,
	[CAPABILITY_KEY.AUTOMATION]: <SceneAutomation />,
	[CAPABILITY_KEY.WEB_APPS]: <SceneWebApps />,
	[CAPABILITY_KEY.IOT]: <SceneIot />,
	[CAPABILITY_KEY.COMPUTER_VISION]: <SceneComputerVision />,
	[CAPABILITY_KEY.MOBILE_APPS]: <SceneMobileApps />,
});
