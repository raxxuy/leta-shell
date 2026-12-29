import { computed, For, With } from "gnim";
import type { WindowProps } from "@/components/types";
import BarPanel from "@/features/bar/BarPanel";
import { useMedia } from "@/hooks/useMedia";
import NowPlaying from "./NowPlaying";
import PlayerRow from "./PlayerRow";

export default function Media(props: Omit<WindowProps, "visible">) {
  const { players } = useMedia();

  const current = computed(() => players()[0]);
  const others = computed(() => players().slice(1));

  return (
    <BarPanel
      {...props}
      icon="circlePlay"
      name="media"
      tooltipText="Now Playing"
      visible={players.as(({ length }) => length > 0)}
    >
      <With value={current}>
        {(player) => player && <NowPlaying player={player} />}
      </With>
      <label
        class="text-muted text-sm"
        label="Not Playing"
        visible={players.as(({ length }) => !length)}
      />
      <For each={others}>{(player) => <PlayerRow player={player} />}</For>
    </BarPanel>
  );
}
