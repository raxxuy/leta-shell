import { SRC } from "@/constants";
import { cacheDir } from "@/lib/cache";
import { buildPath } from "@/lib/fs";

const SOURCE_DIR = buildPath(SRC, "scss");

export const SOURCE_INDEX = buildPath(SOURCE_DIR, "index.scss");
export const DEFAULTS_DIR = buildPath(SOURCE_DIR, "defaults");
export const PALETTE_TOML = buildPath(SRC, "templates", "palette.toml");
export const TAILWIND_EXTEND = buildPath(SRC, "tailwind.extend.css");

export const OUTPUT_DIR = cacheDir("scss");
export const OUTPUT_CSS = buildPath(OUTPUT_DIR, "index.css");
export const UTILITIES_JSON = buildPath(OUTPUT_DIR, "utilities.json");
export const UTILITIES_SCSS = buildPath(OUTPUT_DIR, "utilities.scss");
