import { createBindings } from "@/lib/binding";
import HyprlandService from "@/services/hyprland";

export const useHyprland = () => {
  const service = HyprlandService.get_default();

  return {
    ...createBindings(service.internal, {
      focusedWorkspace: true,
      workspaces: true,
    }),
    focusApp: (name: string) => service.focusApp(name),
    focusWorkspace: (id: number) => service.focusWorkspace(id),
  };
};
