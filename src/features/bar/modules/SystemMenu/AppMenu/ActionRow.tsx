import type Gio from "gi://Gio?version=2.0";
import MenuRow from "@/features/bar/modules/SystemMenu/MenuRow";
import { createMenuAction } from "./createMenuAction";
import type { MenuItem } from "./createMenuItems";

interface ActionRowProps {
  group: Gio.ActionGroup;
  item: MenuItem;
}

export default function ActionRow({ group, item }: ActionRowProps) {
  const { activate, checked, enabled } = createMenuAction(group, item);

  return (
    <MenuRow
      checked={checked}
      label={item.label}
      onClicked={activate}
      visible={enabled}
    />
  );
}
