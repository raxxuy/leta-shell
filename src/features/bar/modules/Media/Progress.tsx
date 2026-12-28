import Gtk from "gi://Gtk?version=4.0";
import { Orientation } from "@/enums";
import { SEEK_STEP } from "./constants";
import { createProgress } from "./createProgress";
import { formatTime } from "./formatTime";
import type { PlayerProps } from "./types";

export default function Progress({ player }: PlayerProps) {
  const { canSeek, drag, elapsed, length, remaining, supported, seek } =
    createProgress(player);

  return (
    <box orientation={Orientation.VERTICAL} visible={supported}>
      <scale
        adjustment={
          <Gtk.Adjustment
            pageIncrement={SEEK_STEP}
            stepIncrement={SEEK_STEP}
            upper={length}
            value={elapsed}
          />
        }
        onChangeValue={(_, _scroll, value) => {
          seek(value);
          return true;
        }}
        onNotifyCssClasses={(self) => drag(self.has_css_class("dragging"))}
        sensitive={canSeek}
      />
      <centerbox class="text-muted text-xs">
        <label label={elapsed.as(formatTime)} slot="start" />
        <label
          label={remaining.as((seconds) => `-${formatTime(seconds)}`)}
          slot="end"
        />
      </centerbox>
    </box>
  );
}
