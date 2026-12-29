import Gtk from "gi://Gtk?version=4.0";
import IconButton from "@/components/IconButton";
import { useTheme } from "@/hooks/useTheme";
import { useVolume } from "@/hooks/useVolume";
import { VOLUME_STEP } from "./constants";

export default function Volume() {
  const { spacing } = useTheme();
  const { mute, volume, setVolume, toggleMute } = useVolume();

  return (
    <box spacing={spacing.md}>
      <IconButton
        icon={mute.as((muted) => (muted ? "volumeX" : "volume"))}
        onClicked={toggleMute}
        tooltipText={mute.as((muted) => (muted ? "Unmute" : "Mute"))}
      />
      <scale
        adjustment={
          <Gtk.Adjustment
            pageIncrement={VOLUME_STEP}
            stepIncrement={VOLUME_STEP}
            upper={1}
            value={volume}
          />
        }
        hexpand
        onChangeValue={(_, _scroll, value) => {
          setVolume(value);
          return true;
        }}
      />
    </box>
  );
}
