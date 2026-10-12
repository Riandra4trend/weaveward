import { S } from "@mobily/ts-belt";
import { CMS_SEED_PREFIX } from "./constants";

const CMS_ID_PATTERN =
	/^(?:[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}|seed:[a-z0-9]+(?:-[a-z0-9]+)*)$/;

const MEDIA_ID_PATTERN =
	/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

export const validCmsId = (id: string): boolean => CMS_ID_PATTERN.test(id);

export const validMediaId = (id: string): boolean => MEDIA_ID_PATTERN.test(id);

export const isSeedId = (id: string): boolean =>
	S.startsWith(id, CMS_SEED_PREFIX);

export const seedId = (slug: string): string => `${CMS_SEED_PREFIX}${slug}`;
