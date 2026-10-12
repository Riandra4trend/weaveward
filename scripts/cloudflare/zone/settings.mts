import { G } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { HTTP_METHOD } from "../lib/api-client.mjs";
import { heading, report, STATUS } from "../lib/report.mjs";
import { inSequence } from "../lib/sequence.mjs";
import { DESIRED_SETTINGS, type TDesiredSetting } from "./constants.mjs";
import {
	applyChange,
	readOrReport,
	type TZoneContext,
	zonePath,
} from "./context.mjs";
import { ZONE_MESSAGE } from "./messages.mjs";

type TSettingState = {
	id: string;
	value: unknown;
	editable?: boolean;
};

const SETTINGS_PATH = "/settings/";

const settingPath = (context: TZoneContext, setting: TDesiredSetting): string =>
	zonePath(context, `${SETTINGS_PATH}${setting.id}`);

const ensureSetting = async (
	context: TZoneContext,
	setting: TDesiredSetting,
): Promise<void> => {
	const state = await readOrReport<TSettingState>(
		context,
		{ method: HTTP_METHOD.GET, path: settingPath(context, setting) },
		ZONE_MESSAGE.SETTING_LABEL(setting.id),
	);
	if (G.isNullable(state)) {
		return;
	}
	const current = String(state.value);
	await match(state)
		.when(
			(): boolean => current === setting.value,
			async (): Promise<void> =>
				report(STATUS.OK, ZONE_MESSAGE.SETTING_OK(setting.id, current)),
		)
		.when(
			(candidate: TSettingState): boolean => candidate.editable === false,
			async (): Promise<void> =>
				report(
					STATUS.WARN,
					ZONE_MESSAGE.SETTING_LOCKED(setting.id, current, setting.value),
				),
		)
		.otherwise(async (): Promise<void> => {
			await applyChange(
				context,
				ZONE_MESSAGE.SETTING_CHANGE(setting.id, current, setting.value),
				{
					method: HTTP_METHOD.PATCH,
					path: settingPath(context, setting),
					body: { value: setting.value },
				},
			);
		});
};

export const configureSettings = async (
	context: TZoneContext,
): Promise<void> => {
	heading(ZONE_MESSAGE.SECTION_SETTINGS);
	await inSequence(
		DESIRED_SETTINGS,
		(setting: TDesiredSetting): Promise<void> =>
			ensureSetting(context, setting),
	);
};
