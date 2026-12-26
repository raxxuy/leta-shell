import type GObject from "gi://GObject?version=2.0";
import Gtk from "gi://Gtk?version=4.0";
import { GtkRenderer } from "@gnim-js/gtk4";
import { difference } from "es-toolkit";
import { cleanupWidget, scan } from "@/lib/styles/plugin";
import { intrinsics } from "./intrinsics";

export class AppRenderer extends GtkRenderer {
  override setChildren(
    parent: GObject.Object,
    children: GObject.Object[],
    prev: GObject.Object[],
  ): void {
    super.setChildren(parent, children, prev);

    difference(children, prev).forEach((child) => {
      if (child instanceof Gtk.Widget) scan(child).catch(console.error);
    });
  }

  override disposeObject(object: GObject.Object): void {
    if (object instanceof Gtk.Widget) cleanupWidget?.(object);
    super.disposeObject(object);
  }

  override resolveTag(tag: string) {
    return intrinsics[tag as keyof typeof intrinsics] ?? super.resolveTag(tag);
  }
}
