import { sample } from "es-toolkit";
import { computed, createState, For } from "gnim";
import CloseOnEscape from "@/components/CloseOnEscape";
import EmptyState from "@/components/EmptyState";
import Icon from "@/components/Icon";
import IconButton from "@/components/IconButton";
import type { WindowProps } from "@/components/types";
import { POINTER } from "@/constants";
import {
  Align,
  EllipsizeMode,
  EventControllerScrollFlags,
  Orientation,
} from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import { useWallpaper } from "@/hooks/useWallpaper";
import { VISIBLE_COUNT } from "./constants";
import { createSlidingWindow } from "./createSlidingWindow";
import Thumbnail from "./Thumbnail";

export default function PickerWindow({
  application,
}: Pick<WindowProps, "application">) {
  const { images, path, select } = useWallpaper();
  const { spacing } = useTheme();

  const { start, visible, hasPrevious, hasNext, slide, center } =
    createSlidingWindow(images, VISIBLE_COUNT);

  const [peeked, setPeeked] = createState<string | null>(null);
  const expanded = computed(() => peeked() ?? path());

  const currentName = computed(
    () => images().find((image) => image.path === path())?.name ?? "",
  );

  const range = computed(
    () => `${start() + 1}–${start() + visible().length} of ${images().length}`,
  );

  const showCurrent = () => {
    setPeeked(null);
    center(images.peek().findIndex((image) => image.path === path.peek()));
  };

  const shuffle = () => {
    const others = images.peek().filter((image) => image.path !== path.peek());
    select(sample(others).path);
    showCurrent();
  };

  return (
    <layerwindow
      application={application}
      hideOnClose
      keyboardMode="on-demand"
      name="picker"
      namespace="leta-shell"
      onShow={showCurrent}
    >
      <CloseOnEscape />
      <box
        class="glass rounded-[20px] border px-4"
        orientation={Orientation.VERTICAL}
      >
        <centerbox class="min-h-14">
          <box slot="start" spacing={spacing.sm}>
            <label
              class="text-foreground text-base font-semibold"
              label="Wallpapers"
            />
            <label
              class="text-muted text-sm"
              ellipsize={EllipsizeMode.END}
              label={currentName}
              maxWidthChars={40}
            />
          </box>
          <IconButton
            actionName="window.close"
            icon="x"
            slot="end"
            tooltipText="Close"
          />
        </centerbox>
        <box class="min-h-72 min-w-280" spacing={spacing.sm}>
          <eventcontrollermotion onLeave={() => setPeeked(null)} />
          <eventcontrollerscroll
            flags={
              EventControllerScrollFlags.BOTH_AXES |
              EventControllerScrollFlags.DISCRETE
            }
            onScroll={(_, dx, dy) => {
              slide(Math.sign(dx || dy));
              return true;
            }}
          />
          <For each={visible}>
            {({ name, path }) => (
              <Thumbnail
                expanded={expanded}
                name={name}
                onPeek={() => setPeeked(path)}
                path={path}
              />
            )}
          </For>
          <box visible={images.as(({ length }) => !length)}>
            <EmptyState
              hint="Add images to one of the source folders in wallpaper.json"
              icon="image"
              title="No wallpapers found"
            />
          </box>
        </box>
        <centerbox class="min-h-14">
          <button
            class="icon-button px-3"
            cursor={POINTER}
            onClicked={shuffle}
            slot="start"
            valign={Align.CENTER}
            visible={images.as(({ length }) => length > 1)}
          >
            <box spacing={spacing.sm}>
              <Icon name="shuffle" weight={600} />
              <label class="text-sm font-semibold" label="Shuffle" />
            </box>
          </button>
          <box
            slot="end"
            spacing={spacing.sm}
            valign={Align.CENTER}
            visible={images.as(({ length }) => length > VISIBLE_COUNT)}
          >
            <label class="text-muted mr-2 text-sm" label={range} xalign={1} />
            <IconButton
              icon="chevronLeft"
              onClicked={() => slide(-VISIBLE_COUNT)}
              sensitive={hasPrevious}
              tooltipText="Previous"
            />
            <IconButton
              icon="chevronRight"
              onClicked={() => slide(VISIBLE_COUNT)}
              sensitive={hasNext}
              tooltipText="Next"
            />
          </box>
        </centerbox>
      </box>
    </layerwindow>
  );
}
