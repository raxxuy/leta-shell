import { isNotNil } from "es-toolkit";
import { computed } from "gnim";
import { useHyprland } from "@/hooks/useHyprland";
import { useTray } from "@/hooks/useTray";
import { createBindings } from "@/lib/binding";
import { createDesktopMenu } from "./createDesktopMenu";

export const createAppMenus = () => {
  const { focusedClient } = useHyprland();
  const { entries } = useTray();

  const item = computed(
    () => entries().find(({ pid }) => pid === focusedClient.pid())?.item,
  );

  const trayMenu = computed(() => {
    const current = item();
    if (!current) return null;

    const { actionGroup, menuModel } = createBindings(current, {
      actionGroup: true,
      menuModel: true,
    });

    const group = actionGroup();
    const model = menuModel();
    return model && group && { group, model };
  });

  const desktopMenu = computed(() => {
    const windowClass = focusedClient.class();
    return windowClass ? createDesktopMenu(windowClass) : null;
  });

  return computed(() => [trayMenu(), desktopMenu()].filter(isNotNil));
};
