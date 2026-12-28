import type Gtk from "gi://Gtk?version=4.0";
import { registerCss } from "./css";
import { applyPalette } from "./palette";
import { scan } from "./plugin";

export const applyStyles = async (
  application: Gtk.Application,
  wallpaper: string | null,
): Promise<void> => {
  registerCss();
  await Promise.all(application.get_windows().map(scan));
  await applyPalette(wallpaper);
};
