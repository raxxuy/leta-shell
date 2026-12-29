import { computed, With } from "gnim";
import type { WindowProps } from "@/components/types";
import { EventControllerScrollFlags } from "@/enums";
import BarPanel from "@/features/bar/BarPanel";
import PlayerRow from "@/features/bar/modules/Media/PlayerRow";
import { useMedia } from "@/hooks/useMedia";
import { useVolume } from "@/hooks/useVolume";
import { VOLUME_STEP } from "./constants";
import Volume from "./Volume";

export default function ControlCenter(props: Omit<WindowProps, "visible">) {
  const { players } = useMedia();
  const { volume, setVolume } = useVolume();

  const current = computed(() => players()[0]);

  return (
    <box>
      <eventcontrollerscroll
        flags={EventControllerScrollFlags.VERTICAL}
        onScroll={(_, _dx, dy) => {
          setVolume(volume.peek() - dy * VOLUME_STEP);
          return true;
        }}
      />
      <BarPanel
        {...props}
        icon="slidersHorizontal"
        name="control-center"
        tooltipText="Control Center"
      >
        <Volume />
        <With value={current}>
          {(player) => player && <PlayerRow player={player} />}
        </With>
      </BarPanel>
    </box>
  );
}
