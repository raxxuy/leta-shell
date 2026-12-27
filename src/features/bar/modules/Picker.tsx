import Icon from "@/components/Icon";
import type { WindowProps } from "@/components/types";
import { POINTER } from "@/constants";
import { toggle } from "@/lib/requests";

export default function Picker({
  application,
}: Pick<WindowProps, "application">) {
  return (
    <button
      class="text-muted hover:text-foreground focus-visible:text-foreground transition-colors active:opacity-80"
      cursor={POINTER}
      onClicked={() => toggle("picker", application)}
      tooltipText="Wallpapers"
    >
      <Icon name="image" size="lg" weight={600} />
    </button>
  );
}
