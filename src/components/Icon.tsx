import { computed, type MaybeAccessor, prop } from "gnim";
import type { PixelSize } from "@/config/schemas";
import { useTheme } from "@/hooks/useTheme";
import { type IconName, icons } from "@/lib/icons";

export interface IconProps {
  class?: MaybeAccessor<string>;
  name: MaybeAccessor<IconName>;
  size?: MaybeAccessor<keyof PixelSize>;
  weight?: MaybeAccessor<number>;
}

export default function Icon({
  name,
  size = "md",
  class: className,
  weight,
}: IconProps) {
  const { pixelSize } = useTheme();

  const $size = prop(size);
  const pixels = computed(() => pixelSize[$size()]());

  return (
    <svg
      class={className}
      pixelSize={pixels}
      source={prop(name).as((icon) => ({ markup: icons[icon] }))}
      weight={weight}
    />
  );
}
