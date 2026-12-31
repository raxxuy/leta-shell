import type GioUnix from "gi://GioUnix?version=2.0";
import AppsService from "@/services/apps";

export const useApps = () => {
  const service = AppsService.get_default();
  const { apps, launches } = service;

  return {
    apps,
    launches,
    countLaunch: (app: GioUnix.DesktopAppInfo) => service.countLaunch(app),
  };
};
