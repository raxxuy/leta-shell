import type { WindowProps } from "@/components/types";
import BarButton from "@/features/bar/BarButton";
import { toggle } from "@/lib/requests";

export default function Picker({
  application,
}: Pick<WindowProps, "application">) {
  return (
    <BarButton
      icon="image"
      onClicked={() => toggle("picker", application)}
      tooltipText="Wallpapers"
    />
  );
}
