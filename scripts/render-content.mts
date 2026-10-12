import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderCaseStudies } from "../src/lib/content/case-studies-render";
import { loadRepositoryArticles } from "../src/lib/content/repository-articles";

const DESTINATION = path.join(process.cwd(), "src", "content", "rendered.json");
const TEMPORARY_SUFFIX = ".tmp";
const ENCODING = "utf8";
const NEWLINE = "\n";

const previousOutput = async (): Promise<string> => {
	try {
		return await readFile(DESTINATION, ENCODING);
	} catch {
		return "";
	}
};

const [articles, caseStudies] = await Promise.all([
	loadRepositoryArticles(),
	renderCaseStudies(),
]);
const output = `${JSON.stringify({ articles, caseStudies })}${NEWLINE}`;

if ((await previousOutput()) !== output) {
	const temporary = `${DESTINATION}${TEMPORARY_SUFFIX}`;
	await writeFile(temporary, output, ENCODING);
	await rename(temporary, DESTINATION);
}

console.log(
	`Rendered content ready: ${articles.length} articles and ${caseStudies.length} project studies (${Math.round(output.length / 1024)} KiB).`,
);
