import z from "zod";

export const WallpaperSchema = z
  .object({
    path: z.string().nullable().default(null),
    sources: z.array(z.string()).default(["~/Pictures"]),
  })
  .prefault({});
