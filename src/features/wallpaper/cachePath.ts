import GLib from "gi://GLib?version=2.0";
import { cacheDir } from "@/lib/cache";
import { buildPath, modifiedTime } from "@/lib/fs";

export const cachePath = (
  source: string,
  width: number,
  height: number,
): string => {
  const hash = GLib.compute_checksum_for_string(
    GLib.ChecksumType.SHA256,
    `${source}:${modifiedTime(source)}`,
    -1,
  ) as string;

  return buildPath(cacheDir("wallpapers", hash), `${width}x${height}.png`);
};
