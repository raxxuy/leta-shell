import type { WindowProps } from "@/components/types";
import { Align } from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import Clock from "./modules/Clock";
import ControlCenter from "./modules/ControlCenter";
import Launcher from "./modules/Launcher";
import Media from "./modules/Media";
import Picker from "./modules/Picker";
import SystemMenu from "./modules/SystemMenu";
import Workspaces from "./modules/Workspaces";

export default function BarWindow(props: WindowProps) {
  const { spacing } = useTheme();

  return (
    <layerwindow
      {...props}
      anchor={["top", "left", "right"]}
      exclusivity="exclusive"
      name="bar"
      namespace="leta-shell"
    >
      <centerbox class="glass min-h-8 border-b px-4">
        <box slot="start" spacing={spacing.md} valign={Align.CENTER}>
          <SystemMenu application={props.application} monitor={props.monitor} />
          <Workspaces />
        </box>
        <box slot="end" spacing={spacing.md} valign={Align.CENTER}>
          <Media application={props.application} monitor={props.monitor} />
          <Launcher application={props.application} />
          <Picker application={props.application} />
          <ControlCenter
            application={props.application}
            monitor={props.monitor}
          />
          <Clock />
        </box>
      </centerbox>
    </layerwindow>
  );
}
