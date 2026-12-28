import MediaService from "@/services/media";

export const useMedia = () => {
  const { players } = MediaService.get_default();

  return { players };
};
