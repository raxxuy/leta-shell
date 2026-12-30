import Gdk from "gi://Gdk?version=4.0";
import { createState } from "gnim";
import type { WindowProps } from "@/components/types";
import { RevealerTransitionType } from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import AppMenu from "./AppMenu";
import PowerMenu from "./PowerMenu";
import WindowMenu from "./WindowMenu";

export default function SystemMenu(props: Omit<WindowProps, "visible">) {
  const { spacing } = useTheme();

  const [revealed, setRevealed] = createState(false);

  return (
    <box>
      <box>
        <gestureclick
          button={Gdk.BUTTON_SECONDARY}
          onPressed={() => setRevealed((open) => !open)}
        />
        <PowerMenu {...props} />
      </box>
      <revealer
        revealChild={revealed}
        transitionType={RevealerTransitionType.SLIDE_RIGHT}
      >
        <box class="pl-3" spacing={spacing.md}>
          <AppMenu {...props} />
          <WindowMenu {...props} />
        </box>
      </revealer>
    </box>
  );
}
