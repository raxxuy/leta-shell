import type { JSX } from "gnim";
import Icon from "@/components/Icon";
import { POINTER } from "@/constants";
import { Align } from "@/enums";
import type { IconName } from "@/lib/icons";

interface IconButtonProps
  extends Pick<
    JSX.IntrinsicElements["button"],
    "actionName" | "onClicked" | "sensitive" | "slot" | "tooltipText"
  > {
  icon: IconName;
}

export default function IconButton({ icon, ...props }: IconButtonProps) {
  return (
    <button
      class="picker-button"
      cursor={POINTER}
      valign={Align.CENTER}
      {...props}
    >
      <Icon name={icon} weight={600} />
    </button>
  );
}
