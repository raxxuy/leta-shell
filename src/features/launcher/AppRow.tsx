import Gdk from "gi://Gdk?version=4.0";
import type GioUnix from "gi://GioUnix?version=2.0";
import { type Accessor, computed } from "gnim";
import { POINTER } from "@/constants";
import { EllipsizeMode } from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import { ROW_HEIGHT } from "./constants";

const stateClasses = {
  selected: {
    icon: "scale-115",
    detail: "opacity-100 delay-100",
  },
  idle: {
    icon: "scale-100",
    detail: "opacity-60",
  },
} as const;

interface AppRowProps {
  app: GioUnix.DesktopAppInfo;
  onClicked: () => void;
  onFocus: () => void;
  onOpenNew: () => void;
  selected: Accessor<boolean>;
}

export default function AppRow({
  app,
  onClicked,
  onFocus,
  onOpenNew,
  selected,
}: AppRowProps) {
  const { pixelSize, spacing } = useTheme();

  const state = computed(() => stateClasses[selected() ? "selected" : "idle"]);

  return (
    <button
      class="hover:bg-foreground/5 active:bg-foreground/10 rounded-xl px-2.5 transition-colors"
      cursor={POINTER}
      heightRequest={ROW_HEIGHT}
      onClicked={onClicked}
    >
      <eventcontrollerfocus onEnter={onFocus} />
      <gestureclick button={Gdk.BUTTON_MIDDLE} onPressed={onOpenNew} />
      <box spacing={spacing.md}>
        <image
          class={state.as(
            ({ icon }) =>
              `transition-[transform] duration-500 ease-picker ${icon}`,
          )}
          gicon={app.get_icon()}
          pixelSize={pixelSize.xl}
        />
        <label
          class="text-foreground text-sm font-medium"
          ellipsize={EllipsizeMode.END}
          label={app.get_name()}
        />
        <label
          class={state.as(
            ({ detail }) =>
              `text-muted text-sm transition-opacity duration-200 ${detail}`,
          )}
          ellipsize={EllipsizeMode.END}
          label={app.get_generic_name() ?? ""}
        />
      </box>
    </button>
  );
}
