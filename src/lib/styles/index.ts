import type Gtk from "gi://Gtk?version=4.0";
import { compileCss, registerCss } from "./css";
import { scan } from "./plugin";

export const applyStyles = async (
  application: Gtk.Application,
): Promise<void> => {
  registerCss();
  await Promise.all(application.get_windows().map(scan));
  await compileCss();
};
