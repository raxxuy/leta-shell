import Icon from "@/components/Icon";
import { Align, Orientation } from "@/enums";
import { useTheme } from "@/hooks/useTheme";

export default function EmptyState() {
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
      <Icon name="image" size="3xl" />
      <label
        class="text-foreground font-semibold"
        label="No wallpapers found"
      />
      <label
        class="text-sm"
        label="Add images to one of the source folders in wallpaper.json"
      />
    </box>
  );
}
