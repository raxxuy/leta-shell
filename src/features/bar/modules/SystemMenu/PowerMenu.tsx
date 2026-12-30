import type { WindowProps } from "@/components/types";
import { Orientation } from "@/enums";
import { useHyprland } from "@/hooks/useHyprland";
import { exec } from "@/lib/process";
import MenuPanel from "./MenuPanel";
import MenuRow from "./MenuRow";

export default function PowerMenu(props: Omit<WindowProps, "visible">) {
  const { logOut } = useHyprland();

  const power = (action: string) => () => void exec(["systemctl", action]);

  return (
    <MenuPanel {...props} icon="command" name="power-menu" tooltipText="Power">
      <box orientation={Orientation.VERTICAL}>
        <MenuRow label="Sleep" onClicked={power("suspend")} />
        <MenuRow label="Log Out" onClicked={logOut} />
        <MenuRow label="Restart" onClicked={power("reboot")} />
        <MenuRow label="Shut Down" onClicked={power("poweroff")} />
      </box>
    </MenuPanel>
  );
}
