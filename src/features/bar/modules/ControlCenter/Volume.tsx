import Gtk from "gi://Gtk?version=4.0";
import { computed, createState } from "gnim";
import IconButton from "@/components/IconButton";
import { Orientation } from "@/enums";
import { useAudioOutputs } from "@/hooks/useAudioOutputs";
import { useTheme } from "@/hooks/useTheme";
import { useVolume } from "@/hooks/useVolume";
import { VOLUME_STEP } from "./constants";
import Outputs from "./Outputs";

const states = {
  muted: {
    icon: "volumeX",
    tooltip: "Unmute",
  },
  unmuted: {
    icon: "volume",
    tooltip: "Mute",
  },
} as const;

export default function Volume() {
  const { spacing } = useTheme();
  const { mute, volume, setVolume, toggleMute } = useVolume();
  const { outputs } = useAudioOutputs();

  const [expanded, setExpanded] = createState(false);

  const state = mute.as((muted) => states[muted ? "muted" : "unmuted"]);

  const hasChoice = outputs.as(({ length }) => length > 1);
  const revealed = computed(() => expanded() && hasChoice());

  return (
    <box orientation={Orientation.VERTICAL}>
      <box spacing={spacing.md}>
        <IconButton
          icon={state.as(({ icon }) => icon)}
          onClicked={toggleMute}
          tooltipText={state.as(({ tooltip }) => tooltip)}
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
        <IconButton
          icon={expanded.as((open) => (open ? "chevronUp" : "chevronDown"))}
          onClicked={() => setExpanded((open) => !open)}
          size="sm"
          tooltipText="Sound Output"
          visible={hasChoice}
        />
      </box>
      <Outputs
        onSelect={() => setExpanded(false)}
        outputs={outputs}
        revealed={revealed}
      />
    </box>
  );
}
