import type Gtk from "gi://Gtk?version=4.0";
import { clamp } from "es-toolkit";
import { Orientation } from "@/enums";

export const useAnchor = () => {
  let anchor: Gtk.Widget;

  const setAnchor = (self: Gtk.Widget) => {
    anchor = self;
  };

  const alignToAnchor = (panel: Gtk.Widget) => {
    if (!anchor.get_mapped()) return;

    const bar = anchor.get_root() as Gtk.Window;
    const barWidth = bar.get_width();
    const [, { origin, size }] = anchor.compute_bounds(bar);
    const center = origin.x + size.width / 2;

    panel.marginEnd = 0;
    const [, width] = panel.measure(Orientation.HORIZONTAL, -1);

    panel.marginEnd = clamp(barWidth - center - width / 2, 0, barWidth - width);
  };

  return { alignToAnchor, setAnchor };
};
