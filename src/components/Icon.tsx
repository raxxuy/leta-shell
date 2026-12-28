import { type MaybeAccessor, prop } from "gnim";
import type { PixelSize } from "@/config/schemas";
import { useTheme } from "@/hooks/useTheme";
import { type IconName, icons } from "@/lib/icons";

export interface IconProps {
  class?: string;
  name: MaybeAccessor<IconName>;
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
      source={prop(name).as((icon) => ({ markup: icons[icon] }))}
      weight={weight}
    />
  );
}
