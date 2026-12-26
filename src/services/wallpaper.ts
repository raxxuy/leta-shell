import { register } from "gnim/gobject";
import { config } from "@/config/store";
import { BaseService } from "./base";

@register
export default class WallpaperService extends BaseService {
  readonly monitors = config.value.as((value) => value.wallpaper.monitors);
}
