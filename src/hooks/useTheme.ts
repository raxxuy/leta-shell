import ConfigService from "@/services/config";

export const useTheme = () => {
  const { spacing, pixelSize } = ConfigService.get_default();

  return {
    spacing,
    pixelSize,
  };
};
