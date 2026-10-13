import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { toCaseStudy } from "@/lib/content/case-study-entry";
import type { TContentDocument } from "@/lib/content/manifest";
import matter from "gray-matter";
import type { TCaseStudyDetail } from "./types";

const FIXTURE_FILE = "concept-study.fixture.md";

const FIXTURE_PATH = fileURLToPath(new URL(FIXTURE_FILE, import.meta.url));

const ENCODING = "utf8";

export const conceptStudyDocument = (): TContentDocument => {
	const parsed = matter(readFileSync(FIXTURE_PATH, ENCODING));
	return { filename: FIXTURE_FILE, data: parsed.data, content: parsed.content };
};

export const prerenderedConceptStudy = async (): Promise<TCaseStudyDetail> => {
	const serialized = JSON.stringify(await toCaseStudy(conceptStudyDocument()));
	const study: TCaseStudyDetail = JSON.parse(serialized);
	return study;
};
