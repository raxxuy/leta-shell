import { For, subscribe } from "gnim";
import type { WindowProps } from "@/components/types";
import MenuPanel from "@/features/bar/modules/SystemMenu/MenuPanel";
import { createAppMenus } from "./createAppMenus";
import MenuItems from "./MenuItems";

const PANEL_NAME = "app-menu";

export default function AppMenu(props: Omit<WindowProps, "visible">) {
  const menus = createAppMenus();
  const available = menus.as(({ length }) => length > 0);

  subscribe(available, () => {
    if (available.peek()) return;

    props.application
      .get_windows()
      .filter(({ name }) => name === PANEL_NAME)
      .forEach((window) => void window.hide());
  });

  return (
    <MenuPanel
      {...props}
      icon="layoutGrid"
      name={PANEL_NAME}
      tooltipText="App"
      visible={available}
    >
      <For each={menus}>{(menu) => <MenuItems {...menu} />}</For>
    </MenuPanel>
  );
}
