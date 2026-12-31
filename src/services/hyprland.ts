import AstalHyprland from "gi://AstalHyprland?version=0.1";
import { register } from "gnim/gobject";
import { BaseService } from "./base";

export type WindowAction = "close" | "float" | "fullscreen";

@register
export default class HyprlandService extends BaseService {
  get internal(): AstalHyprland.Hyprland {
    return AstalHyprland.get_default();
  }

  controlWindow(action: WindowAction): void {
    const address = this.internal.focusedClient?.address;
    if (!address) return;

    this.internal.dispatch(
      `hl.dsp.window.${action}({ window = "address:0x${address}" })`,
      "",
    );
  }

  focusWorkspace(id: number): void {
    this.internal.dispatch(`hl.dsp.focus({ workspace = ${id} })`, "");
  }

  focusApp(name: string): void {
    const app = name.replace(/[^\w.-]/g, "");
    if (!app) return;

    this.internal.dispatch(
      `hl.dsp.focus({ window = "class:(?i)^${app}.*" })`,
      "",
    );
  }

  focusWindow(address: string): void {
    this.internal.dispatch(
      `hl.dsp.focus({ window = "address:0x${address}" })`,
      "",
    );
  }

  logOut(): void {
    this.internal.dispatch("hl.dsp.exit()", "");
  }
}
