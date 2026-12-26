import WallpaperService from "@/services/wallpaper";

export const useWallpaper = () => {
  const { monitors } = WallpaperService.get_default();

  return { monitors };
};
