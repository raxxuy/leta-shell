import AstalMpris from "gi://AstalMpris?version=0.1";
import IconButton, { type IconButtonProps } from "@/components/IconButton";
import { createBindings } from "@/lib/binding";
import type { PlayerProps } from "./types";

const states = {
  playing: {
    icon: "pause",
    tooltip: "Pause",
  },
  paused: {
    icon: "play",
    tooltip: "Play",
  },
} as const;

export default function PlayButton({
  player,
  size,
}: PlayerProps & Pick<IconButtonProps, "size">) {
  const { canControl, playbackStatus } = createBindings(player, {
    canControl: true,
    playbackStatus: true,
  });

  const state = playbackStatus.as(
    (status) =>
      states[
        status === AstalMpris.PlaybackStatus.PLAYING ? "playing" : "paused"
      ],
  );

  return (
    <IconButton
      icon={state.as(({ icon }) => icon)}
      onClicked={() => player.play_pause()}
      sensitive={canControl}
      size={size}
      tooltipText={state.as(({ tooltip }) => tooltip)}
    />
  );
}
