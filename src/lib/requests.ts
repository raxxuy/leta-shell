import type Gtk from "gi://Gtk?version=4.0";

export const handleRequest = (
  application: Gtk.Application,
  args: string[],
): void => {
  const [command, name] = args;

  if (command !== "toggle" || !name || args.length !== 2) {
    throw new Error("Usage: toggle <window-name>");
  }

  toggle(application, name);
};

const toggle = (application: Gtk.Application, name: string): void => {
  const windows = application
    .get_windows()
    .filter((window) => window.name === name);

  if (!windows.length) throw new Error(`No window named "${name}"`);

  const visible = windows.some((window) => window.visible);
  for (const window of windows) window.visible = !visible;
};
