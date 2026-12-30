import type { WindowProps } from "@/components/types";
import { Orientation } from "@/enums";
import { useHyprland } from "@/hooks/useHyprland";
import MenuPanel from "./MenuPanel";
import MenuRow from "./MenuRow";

export default function WindowMenu(props: Omit<WindowProps, "visible">) {
  const { controlWindow, focusedClient } = useHyprland();

  return (
    <MenuPanel
      {...props}
      icon="appWindow"
      name="window-menu"
      tooltipText="Window"
    >
      <box
        class="transition-opacity disabled:opacity-40"
        orientation={Orientation.VERTICAL}
        sensitive={focusedClient.address.as(Boolean)}
      >
        <MenuRow
          checked={focusedClient.floating.as(Boolean)}
          label="Float"
          onClicked={() => controlWindow("float")}
        />
        <MenuRow
          label="Fullscreen"
          onClicked={() => controlWindow("fullscreen")}
        />
        <MenuRow label="Close" onClicked={() => controlWindow("close")} />
      </box>
    </MenuPanel>
  );
}
