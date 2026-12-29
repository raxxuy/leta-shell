import type AstalWp from "gi://AstalWp?version=0.1";
import Icon from "@/components/Icon";
import { POINTER } from "@/constants";
import { EllipsizeMode } from "@/enums";
import { useTheme } from "@/hooks/useTheme";
import { createBindings } from "@/lib/binding";

interface OutputRowProps {
  onSelect: () => void;
  output: AstalWp.Endpoint;
}

export default function OutputRow({ onSelect, output }: OutputRowProps) {
  const { spacing } = useTheme();

  const { description, isDefault } = createBindings(output, {
    description: true,
    isDefault: true,
  });

  const name = description.as((text) => text ?? "Unknown output");

  return (
    <button
      class="text-foreground hover:bg-foreground/10 focus-visible:bg-foreground/10 active:bg-foreground/20 rounded-lg px-2 py-1.5 transition-colors"
      cursor={POINTER}
      onClicked={() => {
        output.set_is_default(true);
        onSelect();
      }}
      tooltipText={name}
    >
      <box spacing={spacing.sm}>
        <label
          class="text-sm"
          ellipsize={EllipsizeMode.END}
          hexpand
          label={name}
          maxWidthChars={32}
          xalign={0}
        />
        <box visible={isDefault}>
          <Icon name="check" />
        </box>
      </box>
    </button>
  );
}
