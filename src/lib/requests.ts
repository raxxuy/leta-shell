import type Gio from "gi://Gio?version=2.0";
import GLib from "gi://GLib?version=2.0";
import type Gtk from "gi://Gtk?version=4.0";
import WallpaperService from "@/services/wallpaper";

type Command = (
  target: string,
  application: Gtk.Application,
  cwd: string | null,
) => void;

export const toggle = (name: string, application: Gtk.Application): void => {
  const windows = application
    .get_windows()
    .filter((window) => window.name === name);

  if (!windows.length) throw new Error(`No window named "${name}"`);

  const visible = windows.some((window) => window.visible);

  application
    .get_windows()
    .filter(({ hideOnClose }) => hideOnClose)
    .forEach((window) => void window.hide());

  for (const window of windows) window.visible = !visible;
};

const wallpaper: Command = (path, _, cwd) =>
  WallpaperService.get_default().select(GLib.canonicalize_filename(path, cwd));

const commands = new Map(Object.entries({ toggle, wallpaper }));

export const handleRequest = (
  application: Gtk.Application,
  cmd: Gio.ApplicationCommandLine,
): void => {
  const [, name = "", target, ...rest] = cmd.get_arguments();
  const command = commands.get(name);

  if (!command || !target || rest.length) {
    throw new Error("Usage: toggle <window-name> | wallpaper <path>");
  }

  command(target, application, cmd.get_cwd());
};
