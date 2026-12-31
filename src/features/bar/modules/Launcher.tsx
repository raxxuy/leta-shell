import type { WindowProps } from "@/components/types";
import BarButton from "@/features/bar/BarButton";
import { toggle } from "@/lib/requests";

export default function Launcher({
  application,
}: Pick<WindowProps, "application">) {
  return (
    <BarButton
      icon="search"
      onClicked={() => toggle("launcher", application)}
      tooltipText="Launcher"
    />
  );
}
