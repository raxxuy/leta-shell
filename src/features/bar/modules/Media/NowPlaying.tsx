import IconButton from "@/components/IconButton";
import { Align, Orientation } from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import { createBindings } from "@/lib/binding";
import PlayButton from "./PlayButton";
import Progress from "./Progress";
import TrackInfo from "./TrackInfo";
import type { PlayerProps } from "./types";

export default function NowPlaying({ player }: PlayerProps) {
  const { spacing } = useTheme();

  const { canGoNext, canGoPrevious } = createBindings(player, {
    canGoNext: true,
    canGoPrevious: true,
  });

  return (
    <box orientation={Orientation.VERTICAL} spacing={spacing.xl}>
      <TrackInfo player={player} size="lg" />
      <box orientation={Orientation.VERTICAL}>
        <Progress player={player} />
        <box halign={Align.CENTER} spacing={spacing.sm}>
          <IconButton
            icon="skipBack"
            onClicked={() => player.previous()}
            sensitive={canGoPrevious}
            tooltipText="Previous"
          />
          <PlayButton player={player} />
          <IconButton
            icon="skipForward"
            onClicked={() => player.next()}
            sensitive={canGoNext}
            tooltipText="Next"
          />
        </box>
      </box>
    </box>
  );
}
