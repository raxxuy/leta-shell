import Gdk from "gi://Gdk?version=4.0";
import Gio from "gi://Gio?version=2.0";
import GLib from "gi://GLib?version=2.0";
import Gtk from "gi://Gtk?version=4.0";
import { createState, For, render, subscribe } from "gnim";
import { register } from "gnim/gobject";
import { AppRenderer } from "./components/renderer";
import type { WindowProps } from "./components/types";
import { APP_ID } from "./constants";
import BarWindow from "./features/bar/BarWindow";
import LauncherWindow from "./features/launcher/LauncherWindow";
import PickerWindow from "./features/wallpaper/picker/PickerWindow";
import WallpaperWindow from "./features/wallpaper/WallpaperWindow";
import { handleRequest } from "./lib/requests";
import { applyStyles } from "./lib/styles";
import { applyPalette } from "./lib/styles/palette";
import ConfigService from "./services/config";
import WallpaperService from "./services/wallpaper";

@register
export class App extends Gtk.Application {
  constructor() {
    super({
      applicationId: APP_ID,
      flags: Gio.ApplicationFlags.HANDLES_COMMAND_LINE,
    });
  }

  override vfunc_command_line(cmd: Gio.ApplicationCommandLine): number {
    try {
      if (cmd.isRemote) handleRequest(this, cmd);
      else if (cmd.get_arguments().length > 1) {
        throw new Error("leta-shell is not running");
      } else this.main();
    } catch (error) {
      cmd.printerr_literal(`${error}\n`);
      cmd.set_exit_status(1);
    }

    cmd.done();
    return cmd.get_exit_status();
  }

  protected main(this: App): void {
    const display = Gdk.Display.get_default();
    if (!display) throw new Error("No display available");

    GLib.chdir(GLib.get_home_dir());

    const config = ConfigService.get_default();
    const { path } = WallpaperService.get_default();

    const [visible, setVisible] = createState(false);

    const dispose = render(
      new AppRenderer(),
      () => <Windows application={this} display={display} visible={visible} />,
      this,
    );

    const unsubscribe = subscribe(path, () => applyPalette(path.peek()));

    applyStyles(this, path.peek())
      .catch((error) => console.error("Failed to apply styles:", error))
      .finally(() => setVisible(true));

    this.connect("shutdown", () => {
      unsubscribe();
      dispose();
      config.dispose();
    });
  }
}

const Windows = ({
  display,
  ...props
}: Omit<WindowProps, "monitor"> & { display: Gdk.Display }) => (
  <>
    <LauncherWindow application={props.application} />
    <PickerWindow application={props.application} />
    <For each={display.get_monitors()}>
      {(monitor: Gdk.Monitor) => (
        <>
          <BarWindow {...props} monitor={monitor} />
          <WallpaperWindow {...props} monitor={monitor} />
        </>
      )}
    </For>
  </>
);
