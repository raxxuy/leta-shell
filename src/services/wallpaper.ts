import { register } from "gnim/gobject";
import { config } from "@/config/store";
import { isImage } from "@/lib/fs";
import { BaseService } from "./base";

@register
export default class WallpaperService extends BaseService {
  readonly path = config.value.as(({ wallpaper }) => wallpaper.path);

  select(path: string): void {
    if (!isImage(path)) throw new Error(`Not an image: ${path}`);

    config.update((draft) => {
      draft.wallpaper.path = path;
    });
  }
}
