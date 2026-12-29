import { type JSX, type MaybeAccessor, prop } from "gnim";
import Icon, { type IconProps } from "@/components/Icon";
import { POINTER } from "@/constants";
import { Align } from "@/enums";

const sizeClasses = {
  sm: "min-h-6 min-w-6",
  md: "min-h-8 min-w-8",
} as const;

export interface IconButtonProps
  extends Pick<
    JSX.IntrinsicElements["button"],
    | "actionName"
    | "onClicked"
    | "sensitive"
    | "slot"
    | "tooltipText"
    | "visible"
  > {
  icon: IconProps["name"];
  size?: MaybeAccessor<keyof typeof sizeClasses>;
}

export default function IconButton({
  icon,
  size = "md",
  ...props
}: IconButtonProps) {
  return (
    <button
      class={prop(size).as((key) => `icon-button ${sizeClasses[key]}`)}
      cursor={POINTER}
      valign={Align.CENTER}
      {...props}
    >
      <Icon name={icon} size={size} weight={600} />
    </button>
  );
}
