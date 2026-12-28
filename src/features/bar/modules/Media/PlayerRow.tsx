import { useTheme } from "@/hooks/useTheme";
import PlayButton from "./PlayButton";
import TrackInfo from "./TrackInfo";
import type { PlayerProps } from "./types";

export default function PlayerRow({ player }: PlayerProps) {
  const { spacing } = useTheme();

  return (
    <box class="border-foreground/10 border-t pt-2" spacing={spacing.sm}>
      <TrackInfo player={player} size="sm" />
      <PlayButton player={player} size="sm" />
    </box>
  );
}
