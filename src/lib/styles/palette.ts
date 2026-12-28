import { limitAsync } from "es-toolkit";
import { exec } from "@/lib/process";
import { PALETTE_TOML } from "./constants";
import { compileCss } from "./css";

const generateColors = (image: string) =>
  exec([
    "leta-toolkit",
    "palette",
    `--image=${image}`,
    `--config=${PALETTE_TOML}`,
  ]);

export const applyPalette = limitAsync(
  async (image: string | null): Promise<void> => {
    try {
      if (image) await generateColors(image);
    } catch (error) {
      console.error(`Failed to generate colors from ${image}:`, error);
    }

    await compileCss();
  },
  1,
);
