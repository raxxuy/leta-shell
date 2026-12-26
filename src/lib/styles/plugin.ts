import type Gtk from "gi://Gtk?version=4.0";
import { debounce } from "es-toolkit";
import { agsPlugin } from "tailwind2gtk/plugins/ags";
import { TAILWIND_EXTEND, UTILITIES_JSON, UTILITIES_SCSS } from "./constants";
import { compileCss } from "./css";

const plugin = agsPlugin({
  jsonPath: UTILITIES_JSON,
  cssPath: UTILITIES_SCSS,
  extendPath: TAILWIND_EXTEND,
  onCacheUpdate: debounce(compileCss, 100),
});

export const { cleanupWidget } = plugin;
export const scan = async (widget: Gtk.Widget) => plugin.scan?.(widget);
