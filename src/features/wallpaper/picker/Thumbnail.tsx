import Gio from "gi://Gio?version=2.0";
import { limitAsync } from "es-toolkit";
import { type Accessor, computed, createState } from "gnim";
import { POINTER } from "@/constants";
import { Align, ContentFit, Overflow } from "@/enums";
import { resizeImage } from "@/features/wallpaper/resizeImage";
import { useWallpaper } from "@/hooks/useWallpaper";
import { createEased } from "@/lib/createEased";
import {
  COLLAPSED_WIDTH,
  EASE_TIME,
  EXPANDED_WIDTH,
  THUMBNAIL_SIZE,
} from "./constants";

const resizeThumbnail = limitAsync(resizeImage, 4);

const stateClasses = {
  expanded: {
    image: "scale-100",
    label: "opacity-100 delay-150",
  },
  collapsed: {
    image: "scale-118",
    label: "opacity-0",
  },
} as const;

interface ThumbnailProps {
  expanded: Accessor<string | null>;
  name: string;
  onPeek: () => void;
  path: string;
}

export default function Thumbnail({
  name,
  path,
  expanded,
  onPeek,
}: ThumbnailProps) {
  const { path: selected, select } = useWallpaper();

  const [file, setFile] = createState<Gio.File | null>(null);

  const state = computed(
    () => stateClasses[expanded() === path ? "expanded" : "collapsed"],
  );

  const target = computed(() =>
    expanded() === path ? EXPANDED_WIDTH : COLLAPSED_WIDTH,
  );
  const { animate, value: width } = createEased(target, EASE_TIME);

  resizeThumbnail(path, ...THUMBNAIL_SIZE)
    .then((output) => setFile(Gio.File.new_for_path(output)))
    .catch((error) => console.error(`Failed to resize ${path}:`, error));

  return (
    <button
      class="bg-surface-raised focus-visible:outline-foreground rounded-[14px] focus-visible:outline-2 focus-visible:-outline-offset-3 active:opacity-80"
      cursor={POINTER}
      hexpand
      onClicked={() => select(path)}
      overflow={Overflow.HIDDEN}
    >
      <eventcontrollermotion onEnter={onPeek} />
      <eventcontrollerfocus onEnter={onPeek} />
      <overlay>
        <box
          class="min-h-72"
          ref={animate}
          widthRequest={width.as(Math.round)}
        />
        <picture
          class={state.as(
            ({ image }) =>
              `transition-[transform] duration-700 ease-picker ${image}`,
          )}
          contentFit={ContentFit.COVER}
          file={file}
          slot="overlay"
        />
        <label
          class={state.as(
            ({ label }) =>
              `bg-surface/80 text-foreground mb-3 ml-3.5 rounded-full px-3 py-1 text-sm font-semibold transition-opacity duration-200 ${label}`,
          )}
          halign={Align.START}
          label={name}
          slot="overlay"
          valign={Align.END}
        />
        <box
          class={selected.as(
            (current) =>
              `bg-foreground outline-surface/55 mt-3 min-h-2 min-w-2 rounded-full outline-3 transition-opacity duration-300 ${current === path ? "opacity-100" : "opacity-0"}`,
          )}
          halign={Align.CENTER}
          slot="overlay"
          valign={Align.START}
        />
      </overlay>
    </button>
  );
}
