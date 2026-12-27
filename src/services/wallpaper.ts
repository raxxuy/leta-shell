import Gio from "gi://Gio?version=2.0";
import Gtk from "gi://Gtk?version=4.0";
import { uniqBy } from "es-toolkit";
import { computed, mapList } from "gnim";
import { register } from "gnim/gobject";
import { config } from "@/config/store";
import { isImage } from "@/lib/fs";
import { BaseService } from "./base";

@register
export default class WallpaperService extends BaseService {
  readonly path = config.value.as(
    ({ wallpaper: { path } }) => path && Gio.File.parse_name(path).get_path(),
  );

  private readonly folders = mapList(
    config.value.as(({ wallpaper }) => wallpaper.sources),
    (source) => {
      const file = Gio.File.parse_name(source);
      const model = new Gtk.FilterListModel({
        model: new Gtk.DirectoryList({ attributes: "standard::*", file }),
        filter: new Gtk.FileFilter({ mimeTypes: ["image/*"] }),
      });

      return mapList(model, (info: Gio.FileInfo) => ({
        name: info.get_display_name().replace(/\.[^.]+$/, ""),
        path: file.get_child(info.get_name()).get_path() as string,
      }));
    },
  );

  readonly images = computed(() =>
    uniqBy(
      this.folders().flatMap((images) => images()),
      ({ path }) => path,
    ),
  );

  select(path: string): void {
    if (!isImage(path)) throw new Error(`Not an image: ${path}`);

    config.update((draft) => {
      draft.wallpaper.path = path;
    });
  }
}
