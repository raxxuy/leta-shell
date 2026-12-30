import type Gio from "gi://Gio?version=2.0";
import type GLib from "gi://GLib?version=2.0";
import { range } from "es-toolkit";
import { connectSignal, createState } from "gnim";

export interface MenuItem {
  action: string;
  label: string;
  nested: Gio.MenuModel | null;
  target: GLib.Variant | null;
}

const readItem = (model: Gio.MenuModel, index: number): MenuItem => {
  const readText = (name: string) =>
    model.get_item_attribute_value(index, name, null)?.get_string()[0] ?? "";

  return {
    action: readText("action").replace("dbusmenu.", ""),
    label: readText("label"),
    nested:
      model.get_item_link(index, "section") ??
      model.get_item_link(index, "submenu"),
    target: model.get_item_attribute_value(index, "target", null),
  };
};

export const createMenuItems = (model: Gio.MenuModel) => {
  const readItems = () =>
    range(model.get_n_items()).map((index) => readItem(model, index));

  const [items, setItems] = createState(readItems());
  connectSignal(model, "items-changed", () => setItems(readItems()));

  return items;
};
