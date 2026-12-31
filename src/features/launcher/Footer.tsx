import { type Accessor, computed } from "gnim";
import Icon from "@/components/Icon";
import { Align } from "@/enums";
import { useTheme } from "@/hooks/useTheme";

const KEY_CLASS = "bg-foreground/10 text-foreground min-h-5 rounded-md px-1.5";

interface FooterProps {
  canOpenNew: Accessor<boolean>;
  count: Accessor<number>;
  running: Accessor<boolean>;
}

export default function Footer({ canOpenNew, count, running }: FooterProps) {
  const { spacing } = useTheme();

  const total = computed(() => `${count()} ${count() === 1 ? "app" : "apps"}`);

  const action = running.as((open) =>
    open ? "Switch to Window" : "Open Application",
  );

  const shortcuts = [
    {
      ctrl: true,
      label: "New Window",
      visible: canOpenNew,
    },
    {
      ctrl: false,
      label: action,
      visible: count.as(Boolean),
    },
  ];

  return (
    <box
      class="border-foreground/10 bg-foreground/5 min-h-10 border-t px-4"
      spacing={spacing.lg}
    >
      <label class="text-muted text-xs" hexpand label={total} xalign={0} />
      {shortcuts.map(({ ctrl, label, visible }) => (
        <box spacing={spacing.xs} visible={visible}>
          <label
            class="text-foreground mr-1 text-xs font-medium"
            label={label}
          />
          <label
            class={`${KEY_CLASS} text-xs font-medium`}
            label="Ctrl"
            valign={Align.CENTER}
            visible={ctrl}
          />
          <box class={KEY_CLASS} valign={Align.CENTER}>
            <Icon name="cornerDownLeft" size="sm" />
          </box>
        </box>
      ))}
    </box>
  );
}
