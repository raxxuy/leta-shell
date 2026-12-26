import z from "zod";

export const WallpaperSchema = z
  .object({
    path: z.string().nullable().default(null),
  })
  .prefault({});
