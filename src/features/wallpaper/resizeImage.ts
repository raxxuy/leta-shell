import GLib from "gi://GLib?version=2.0";
import { fileExists, moveFile } from "@/lib/fs";
import { exec } from "@/lib/process";
import { cachePath } from "./cachePath";

export const resizeImage = async (
  source: string,
  width: number,
  height: number,
): Promise<string> => {
  const output = cachePath(source, width, height);
  if (fileExists(output)) return output;

  const temp = `${output}.${GLib.uuid_string_random()}.png`;

  await exec([
    "leta-toolkit",
    "image",
    "cover",
    `--input=${source}`,
    `--output=${temp}`,
    `--width=${width}`,
    `--height=${height}`,
  ]);
  moveFile(temp, output);

  return output;
};
