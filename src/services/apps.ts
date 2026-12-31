import Gio from "gi://Gio?version=2.0";
import type GioUnix from "gi://GioUnix?version=2.0";
import { createState } from "gnim";
import { register } from "gnim/gobject";
import { connect } from "@/decorators";
import { state } from "@/state";
import { BaseService } from "./base";

@register
export default class AppsService extends BaseService {
  private readonly installed = createState(this.readApps());

  readonly apps = this.installed[0];
  readonly launches = state.value.as(({ launches }) => launches);

  @connect("changed", () => Gio.AppInfoMonitor.get())
  protected onAppsChanged(): void {
    const [, setApps] = this.installed;
    setApps(this.readApps());
  }

  countLaunch(app: GioUnix.DesktopAppInfo): void {
    const id = app.get_id() as string;

    state.update(({ launches }) => {
      launches[id] = (launches[id] ?? 0) + 1;
    });
  }

  private readApps(): GioUnix.DesktopAppInfo[] {
    const apps = Gio.AppInfo.get_all() as GioUnix.DesktopAppInfo[];
    return apps.filter((app) => app.should_show());
  }
}
