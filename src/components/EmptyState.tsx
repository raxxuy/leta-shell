import Icon, { type IconProps } from "@/components/Icon";
import { Align, Orientation } from "@/enums";
import { useTheme } from "@/hooks/useTheme";

interface EmptyStateProps {
  hint: string;
  icon: IconProps["name"];
  title: string;
}

export default function EmptyState({ hint, icon, title }: EmptyStateProps) {
  const { spacing } = useTheme();

  return (
    <box
      class="text-muted"
      halign={Align.CENTER}
      hexpand
      orientation={Orientation.VERTICAL}
      spacing={spacing.sm}
      valign={Align.CENTER}
    >
      <Icon name={icon} size="3xl" />
      <label class="text-foreground font-semibold" label={title} />
      <label class="text-sm" label={hint} />
    </box>
  );
}
