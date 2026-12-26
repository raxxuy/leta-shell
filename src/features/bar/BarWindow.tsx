import type { WindowProps } from "@/components/types";
import { Align } from "@/enums";
import Clock from "./modules/Clock";
import Workspaces from "./modules/Workspaces";

export default function BarWindow(props: WindowProps) {
  return (
    <layerwindow
      {...props}
      anchor={["top", "left", "right"]}
      exclusivity="exclusive"
      name="bar"
      namespace="leta-shell"
    >
      <centerbox class="border-b-secondary/15 bg-surface/85 min-h-8 border-b px-4">
        <box halign={Align.START} slot="start" valign={Align.CENTER}>
          <Workspaces />
        </box>
        <box halign={Align.END} slot="end" valign={Align.CENTER}>
          <Clock />
        </box>
      </centerbox>
    </layerwindow>
  );
}
