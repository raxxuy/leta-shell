import GLib from "gi://GLib?version=2.0";
import Gtk from "gi://Gtk?version=4.0";
import { type Accessor, createState, effect, onCleanup } from "gnim";

const SNAP_DISTANCE = 0.001;

export const createEased = (target: Accessor<number>, easeTime: number) => {
  const [value, setValue] = createState(target.peek());

  const animate = (widget: Gtk.Widget) => {
    effect(() => {
      const end = target();

      if (!Gtk.Settings.get_default()?.gtkEnableAnimations) {
        return setValue(end);
      }

      const start = GLib.get_monotonic_time();
      const distance = end - value.peek();

      const tick = widget.add_tick_callback((_, clock) => {
        const elapsed = clock.get_frame_time() - start;
        const remaining = distance * Math.exp(-elapsed / easeTime);
        const moving = Math.abs(remaining) > SNAP_DISTANCE;

        setValue(moving ? end - remaining : end);
        return moving;
      });

      onCleanup(() => widget.remove_tick_callback(tick));
    });
  };

  return { animate, value };
};
