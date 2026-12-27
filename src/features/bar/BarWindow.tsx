import type { WindowProps } from "@/components/types";
import { Align } from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import Clock from "./modules/Clock";
import Picker from "./modules/Picker";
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
      <centerbox class="bg-surface min-h-8 px-4">
        <box slot="start">
          <Workspaces />
        </box>
        <box slot="end" spacing={spacing.md} valign={Align.CENTER}>
          <Picker application={props.application} />
          <Clock />
        </box>
      </centerbox>
    </layerwindow>
  );
}
