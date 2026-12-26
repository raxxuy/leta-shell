import { register } from "gnim/gobject";
import { config } from "@/config/store";
import { watchFile } from "@/decorators";
import { bindFields } from "@/lib/binding";
import { BaseService } from "./base";

@register
export default class ConfigService extends BaseService {
  readonly spacing = bindFields(config.value.as(({ theme }) => theme.spacing));
  readonly pixelSize = bindFields(
    config.value.as(({ theme }) => theme.pixelSize),
  );

  @watchFile(() => config.path)
  protected onConfigChanged(): void {
    config.reload();
  }
}
