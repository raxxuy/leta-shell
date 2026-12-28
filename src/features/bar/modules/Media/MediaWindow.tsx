import type Gtk from "gi://Gtk?version=4.0";
import { computed, For, With } from "gnim";
import CloseOnEscape from "@/components/CloseOnEscape";
import type { WindowProps } from "@/components/types";
import { Align, Orientation } from "@/enums";
import { useMedia } from "@/hooks/useMedia";
import { useTheme } from "@/hooks/useTheme";
import NowPlaying from "./NowPlaying";
import PlayerRow from "./PlayerRow";

interface MediaWindowProps extends Omit<WindowProps, "visible"> {
  onPanelMap: (panel: Gtk.Widget) => void;
}

export default function MediaWindow({
  onPanelMap,
  ...props
}: MediaWindowProps) {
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
          class="bg-surface/90 border-foreground/10 mx-2 mt-2 min-w-80 rounded-[20px] border p-3 backdrop-blur-lg"
          halign={Align.END}
          onMap={onPanelMap}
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
