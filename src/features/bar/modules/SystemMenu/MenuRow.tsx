import type { MaybeAccessor } from "gnim";
import Icon from "@/components/Icon";
import { POINTER } from "@/constants";
import { useTheme } from "@/hooks/useTheme";

interface MenuRowProps {
  checked?: MaybeAccessor<boolean>;
  label: string;
  onClicked: () => void;
  visible?: MaybeAccessor<boolean>;
}

export default function MenuRow({
  checked = false,
  label,
  onClicked,
  visible = true,
}: MenuRowProps) {
  const { spacing } = useTheme();

  return (
    <button
      actionName="window.close"
      class="menu-row"
      cursor={POINTER}
      onClicked={onClicked}
      visible={visible}
    >
      <box spacing={spacing.sm}>
        <label
          class="text-sm font-medium"
          hexpand
          label={label}
          useUnderline
          xalign={0}
        />
        <box visible={checked}>
          <Icon name="check" />
        </box>
      </box>
    </button>
  );
}
