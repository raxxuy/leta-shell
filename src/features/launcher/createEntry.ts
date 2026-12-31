import Gdk from "gi://Gdk?version=4.0";
import type Gtk from "gi://Gtk?version=4.0";
import { DirectionType, EventSequenceState } from "@/enums";

export const createEntry = () => {
  let entry: Gtk.Entry;

  return {
    setEntry: (self: Gtk.Entry) => {
      entry = self;
      (self.get_delegate() as Gtk.Text).action_set_enabled("menu.popup", false);
    },
    blockMenu: (click: Gtk.GestureClick) =>
      click.set_state(EventSequenceState.CLAIMED),
    focusEntry: () => entry.grab_focus(),
    leaveEntry: (key: number) => {
      if (key === Gdk.KEY_Tab || key === Gdk.KEY_Down) {
        entry.root?.child_focus(DirectionType.TAB_FORWARD);
      }

      return false;
    },
    typeInEntry: (keys: Gtk.EventControllerKey) =>
      keys.forward(entry.get_delegate() as Gtk.Text) &&
      entry.grab_focus_without_selecting(),
  };
};
