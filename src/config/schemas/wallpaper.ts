import z from "zod";

export const WallpaperSchema = z
  .object({
    monitors: z.record(z.string(), z.string()).default(() => ({})),
  })
  .prefault({});
