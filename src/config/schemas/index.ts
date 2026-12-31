import { ThemeSchema } from "./theme";
import { WallpaperSchema } from "./wallpaper";

export const configSchemas = {
  theme: ThemeSchema,
  wallpaper: WallpaperSchema,
};

export type { PixelSize, Spacing } from "./theme";
