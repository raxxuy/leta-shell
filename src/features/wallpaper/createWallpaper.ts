import type Gdk from "gi://Gdk?version=4.0";
import Gio from "gi://Gio?version=2.0";
import { type Accessor, createState, effect, onCleanup } from "gnim";
import { useWallpaper } from "@/hooks/useWallpaper";
import { createBindings } from "@/lib/binding";
import { resizeImage } from "./resizeImage";

export const createWallpaper = (
  monitor: Gdk.Monitor,
): Accessor<Gio.File | null> => {
  const { path } = useWallpaper();

  const { geometry, scale } = createBindings(monitor, {
    geometry: true,
    scale: true,
  });

  const [file, setFile] = createState<Gio.File | null>(null);

  effect(() => {
    const source = path();
    if (!source) return setFile(null);

    const cancellable = new Gio.Cancellable();
    onCleanup(() => cancellable.cancel());

    const width = Math.round(geometry().width * scale());
    const height = Math.round(geometry().height * scale());

    resizeImage(source, width, height)
      .then((output) => {
        if (!cancellable.is_cancelled()) setFile(Gio.File.new_for_path(output));
      })
      .catch((error) => console.error(`Failed to resize ${source}:`, error));
  });

  return file;
};
