import Gdk from "gi://Gdk?version=4.0";
import Gtk from "gi://Gtk?version=4.0";
import { limitAsync } from "es-toolkit";
import { exec } from "@/lib/process";
import {
  DEFAULTS_DIR,
  OUTPUT_CSS,
  OUTPUT_DIR,
  SOURCE_INDEX,
} from "./constants";

const provider = new Gtk.CssProvider();

export const registerCss = (): void => {
  const display = Gdk.Display.get_default();
  if (!display) throw new Error("No default display available");

  Gtk.StyleContext.add_provider_for_display(
    display,
    provider,
    Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION,
  );
};

export const compileCss = limitAsync(async (): Promise<void> => {
  try {
    await exec([
      "sass",
      SOURCE_INDEX,
      OUTPUT_CSS,
      `--load-path=${OUTPUT_DIR}`,
      `--load-path=${DEFAULTS_DIR}`,
    ]);
    provider.load_from_path(OUTPUT_CSS);
  } catch (error) {
    console.error("Failed to compile CSS:", error);
  }
}, 1);
