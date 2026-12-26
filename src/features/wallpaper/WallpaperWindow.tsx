import type { WindowProps } from "@/components/types";
import { ContentFit } from "@/enums";
import { createWallpaper } from "./createWallpaper";

export default function WallpaperWindow(props: WindowProps) {
  const wallpaper = createWallpaper(props.monitor);

  return (
    <layerwindow
      {...props}
      anchor={["top", "bottom", "left", "right"]}
      class="bg-surface-raised"
      exclusivity="ignore"
      layer="background"
      name="wallpaper"
      namespace="leta-shell"
    >
      <picture contentFit={ContentFit.COVER} file={wallpaper} />
    </layerwindow>
  );
}
