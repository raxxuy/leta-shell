import WallpaperService from "@/services/wallpaper";

export const useWallpaper = () => {
  const service = WallpaperService.get_default();
  const { path, images } = service;

  return {
    path,
    images,
    select: (image: string) => service.select(image),
  };
};
