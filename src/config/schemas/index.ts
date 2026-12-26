import type z from "zod";
import { ThemeSchema } from "./theme";
import { WallpaperSchema } from "./wallpaper";

export const configSchemas = {
  theme: ThemeSchema,
  wallpaper: WallpaperSchema,
};

export type ConfigKey = keyof typeof configSchemas;
export type Config = { [K in ConfigKey]: z.output<(typeof configSchemas)[K]> };

export type { PixelSize, Spacing } from "./theme";
