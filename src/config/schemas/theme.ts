import { mapValues } from "es-toolkit";
import z from "zod";

const size = (fallback: number) =>
  z.coerce.number().int().positive().default(fallback);

export const ThemeSchema = z
  .object({
    spacing: z
      .object(
        mapValues(
          {
            xs: 4,
            sm: 8,
            md: 12,
            lg: 16,
            xl: 24,
          },
          size,
        ),
      )
      .prefault({}),
    pixelSize: z
      .object(
        mapValues(
          {
            "2xs": 4,
            xs: 8,
            sm: 12,
            md: 16,
            lg: 20,
            xl: 24,
            "2xl": 28,
            "3xl": 32,
            "4xl": 36,
            "5xl": 40,
            "6xl": 44,
            "7xl": 48,
          },
          size,
        ),
      )
      .prefault({}),
  })
  .prefault({});

export type ThemeConfig = z.output<typeof ThemeSchema>;
export type Spacing = ThemeConfig["spacing"];
export type PixelSize = ThemeConfig["pixelSize"];
