import GioUnix from "gi://GioUnix?version=2.0";
import { orderBy } from "es-toolkit";

export const findApps = (
  installed: GioUnix.DesktopAppInfo[],
  launches: Record<string, number>,
  query: string,
) => {
  const apps = orderBy(
    installed.filter((app) => !app.get_boolean("Terminal")),
    [
      (app) => launches[app.get_id() as string] ?? 0,
      (app) => app.get_name().toLowerCase(),
    ],
    ["desc", "asc"],
  );

  if (!query.trim()) return apps;

  return GioUnix.DesktopAppInfo.search(query).flatMap((ids) =>
    apps.filter((app) => ids.includes(app.get_id() as string)),
  );
};
