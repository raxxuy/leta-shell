import Gio from "gi://Gio?version=2.0";
import GioUnix from "gi://GioUnix?version=2.0";
import { sortBy } from "es-toolkit";

export const findApps = (query: string) => {
  const apps = (Gio.AppInfo.get_all() as GioUnix.DesktopAppInfo[]).filter(
    (app) => app.should_show() && !app.get_boolean("Terminal"),
  );

  if (!query.trim()) {
    return sortBy(apps, [(app) => app.get_name().toLowerCase()]);
  }

  return GioUnix.DesktopAppInfo.search(query)
    .flat()
    .flatMap((id) => apps.find((app) => app.get_id() === id) ?? []);
};
