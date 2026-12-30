import Gio from "gi://Gio?version=2.0";
import type GioUnix from "gi://GioUnix?version=2.0";
import { connectSignal } from "gnim";

const findApp = (windowClass: string) =>
  (Gio.AppInfo.get_all() as GioUnix.DesktopAppInfo[])
    .filter((app) => app.list_actions().length > 0)
    .find(
      (app) =>
        app.get_id() === `${windowClass}.desktop` ||
        app.get_startup_wm_class() === windowClass,
    );

export const createDesktopMenu = (windowClass: string) => {
  const app = findApp(windowClass);
  if (!app) return null;

  const group = new Gio.SimpleActionGroup();
  const model = new Gio.Menu();

  app.list_actions().forEach((name) => {
    const action = new Gio.SimpleAction({ name });
    connectSignal(action, "activate", () => app.launch_action(name, null));
    group.add_action(action);
    model.append(app.get_action_name(name), name);
  });

  return { group, model };
};
