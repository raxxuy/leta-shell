import type { PixelSize } from "@/config/schemas";
import { useTheme } from "@/hooks/useTheme";
import { type IconName, icons } from "@/lib/icons";

interface IconProps {
  class?: string;
  name: IconName;
  size?: keyof PixelSize;
  weight?: number;
}

export default function Icon({
  name,
  size = "md",
  class: className,
  weight,
}: IconProps) {
  const { pixelSize } = useTheme();

  return (
    <svg
      class={className}
      pixelSize={pixelSize[size]}
      source={{ markup: icons[name] }}
      weight={weight}
    />
  );
}
