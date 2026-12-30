import TrayService from "@/services/tray";

export const useTray = () => {
  const { entries } = TrayService.get_default();

  return { entries };
};
