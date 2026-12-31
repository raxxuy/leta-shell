import type GioUnix from "gi://GioUnix?version=2.0";
import { useHyprland } from "@/hooks/useHyprland";
import { NEW_WINDOW_ACTION } from "./constants";

export const createOpener = () => {
  const { clients, focusWindow } = useHyprland();

  const findWindow = (app?: GioUnix.DesktopAppInfo) => {
    const names = [
      app?.get_id()?.replace(/\.desktop$/, ""),
      app?.get_startup_wm_class(),
    ].map((name) => name?.toLowerCase());

    return clients().find(({ class: name }) =>
      names.includes(name.toLowerCase()),
    );
  };

  const findNewWindowAction = (app?: GioUnix.DesktopAppInfo) =>
    app?.list_actions().find((name) => NEW_WINDOW_ACTION.test(name));

  const openApp = (app: GioUnix.DesktopAppInfo) => {
    const client = findWindow(app);

    if (client) focusWindow(client.address);
    else app.launch([], null);
  };

  const openNew = (app: GioUnix.DesktopAppInfo) => {
    const action = findNewWindowAction(app);

    if (action) app.launch_action(action, null);
    else openApp(app);
  };

  return { findWindow, findNewWindowAction, openApp, openNew };
};
