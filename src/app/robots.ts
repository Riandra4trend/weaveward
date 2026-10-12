import { robotsFile } from "@/lib/seo/robots";
import type { MetadataRoute } from "next";

const robots = (): MetadataRoute.Robots => robotsFile();

export default robots;
