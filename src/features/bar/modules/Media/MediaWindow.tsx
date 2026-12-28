import { computed, For, With } from "gnim";
import CloseOnEscape from "@/components/CloseOnEscape";
import type { WindowProps } from "@/components/types";
import { Align, Orientation } from "@/enums";
import { useMedia } from "@/hooks/useMedia";
import { useTheme } from "@/hooks/useTheme";
import NowPlaying from "./NowPlaying";
import PlayerRow from "./PlayerRow";

export default function MediaWindow(props: Omit<WindowProps, "visible">) {
  const { players } = useMedia();
  const { spacing } = useTheme();

  const current = computed(() => players()[0]);
  const others = computed(() => players().slice(1));

  return (
    <layerwindow
      {...props}
      anchor={["top", "bottom", "left", "right"]}
      hideOnClose
      keyboardMode="on-demand"
      name="media"
      namespace="leta-shell"
    >
      <CloseOnEscape />
      <overlay>
        <button actionName="window.close" focusable={false} />
        <box
          class="bg-surface/90 border-foreground/10 mt-2 mr-2 min-w-80 rounded-[20px] border p-3 backdrop-blur-lg"
          halign={Align.END}
          orientation={Orientation.VERTICAL}
          slot="overlay"
          spacing={spacing.sm}
          valign={Align.START}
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
        </box>
      </overlay>
    </layerwindow>
  );
}
