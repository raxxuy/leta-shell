import Gio from "gi://Gio?version=2.0";
import { computed } from "gnim";
import Icon from "@/components/Icon";
import { POINTER } from "@/constants";
import {
  Align,
  ContentFit,
  EllipsizeMode,
  Orientation,
  Overflow,
} from "@/enums";
import { useHyprland } from "@/hooks/useHyprland";
import { useTheme } from "@/hooks/useTheme";
import { createBindings } from "@/lib/binding";
import type { PlayerProps } from "./types";

const sizeClasses = {
  sm: "min-h-10 min-w-10 rounded-md",
  lg: "min-h-16 min-w-16 rounded-lg",
} as const;

interface TrackInfoProps extends PlayerProps {
  size: keyof typeof sizeClasses;
}

export default function TrackInfo({ player, size }: TrackInfoProps) {
  const { focusApp } = useHyprland();
  const { spacing } = useTheme();

  const { artist, coverArt, identity, title } = createBindings(player, {
    artist: true,
    coverArt: true,
    identity: true,
    title: true,
  });

  const cover = coverArt.as((path) =>
    path ? Gio.File.new_for_path(path) : null,
  );

  const heading = computed(() => title() || identity());
  const subtitle = computed(() => artist() || identity());

  return (
    <button
      actionName="window.close"
      class="rounded-lg transition-opacity hover:opacity-80 focus-visible:opacity-80 active:opacity-60"
      cursor={POINTER}
      hexpand
      onClicked={() => focusApp(player.entry || player.identity)}
    >
      <box spacing={spacing.md}>
        <overlay
          class={`bg-surface-raised text-muted ${sizeClasses[size]}`}
          overflow={Overflow.HIDDEN}
          valign={Align.CENTER}
        >
          <Icon name="music" />
          <picture contentFit={ContentFit.COVER} file={cover} slot="overlay" />
        </overlay>
        <box orientation={Orientation.VERTICAL} valign={Align.CENTER}>
          <label
            class="text-foreground text-sm font-semibold"
            ellipsize={EllipsizeMode.END}
            label={heading}
            maxWidthChars={24}
            xalign={0}
          />
          <label
            class="text-muted text-sm"
            ellipsize={EllipsizeMode.END}
            label={subtitle}
            maxWidthChars={24}
            xalign={0}
          />
        </box>
      </box>
    </button>
  );
}
