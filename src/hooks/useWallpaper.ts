import WallpaperService from "@/services/wallpaper";

export const useWallpaper = () => {
  const { path } = WallpaperService.get_default();

  return { path };
};
