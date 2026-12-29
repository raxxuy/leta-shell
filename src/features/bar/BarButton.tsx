import type { JSX } from "gnim";
import Icon, { type IconProps } from "@/components/Icon";
import { POINTER } from "@/constants";

export interface BarButtonProps
  extends Pick<
    JSX.IntrinsicElements["button"],
    "actionName" | "onClicked" | "ref" | "tooltipText" | "visible"
  > {
  icon: IconProps["name"];
}

export default function BarButton({ icon, ...props }: BarButtonProps) {
  return (
    <button
      class="text-muted hover:text-foreground focus-visible:text-foreground transition-colors active:opacity-80"
      cursor={POINTER}
      {...props}
    >
      <Icon name={icon} size="lg" weight={600} />
    </button>
  );
}
