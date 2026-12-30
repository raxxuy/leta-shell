import type Gio from "gi://Gio?version=2.0";
import { For } from "gnim";
import { Orientation } from "@/enums";
import ActionRow from "./ActionRow";
import { createMenuItems } from "./createMenuItems";

interface MenuItemsProps {
  group: Gio.ActionGroup;
  model: Gio.MenuModel;
}

export default function MenuItems({ group, model }: MenuItemsProps) {
  const items = createMenuItems(model);

  return (
    <box orientation={Orientation.VERTICAL}>
      <For each={items}>
        {(item) =>
          item.nested ? (
            <>
              <label
                class="text-muted px-2 py-1.5 text-sm"
                label={item.label}
                useUnderline
                visible={!!item.label}
                xalign={0}
              />
              <MenuItems group={group} model={item.nested} />
            </>
          ) : (
            <ActionRow group={group} item={item} />
          )
        }
      </For>
    </box>
  );
}
