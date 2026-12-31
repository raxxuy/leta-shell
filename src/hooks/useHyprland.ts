import { createBindings } from "@/lib/binding";
import HyprlandService, { type WindowAction } from "@/services/hyprland";

export const useHyprland = () => {
  const service = HyprlandService.get_default();

  return {
    ...createBindings(service.internal, {
      clients: true,
      focusedClient: {
        address: true,
        class: true,
        floating: true,
        pid: true,
      },
      focusedWorkspace: true,
      workspaces: true,
    }),
    controlWindow: (action: WindowAction) => service.controlWindow(action),
    focusApp: (name: string) => service.focusApp(name),
    focusWindow: (address: string) => service.focusWindow(address),
    focusWorkspace: (id: number) => service.focusWorkspace(id),
    logOut: () => service.logOut(),
  };
};
