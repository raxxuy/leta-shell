import { range } from "es-toolkit";
import { computed } from "gnim";
import { useHyprland } from "@/hooks/useHyprland";
import { useTheme } from "@/hooks/useTheme";
import { createEased } from "@/lib/createEased";
import { EASE_TIME } from "./constants";
import WorkspaceButton from "./WorkspaceButton";

const WORKSPACE_IDS = range(1, 11);

export default function Workspaces() {
  const { focusedWorkspace } = useHyprland();
  const { spacing } = useTheme();

  const focusedId = computed(() => focusedWorkspace()?.id ?? 0);
  const { animate, value: position } = createEased(focusedId, EASE_TIME);

  return (
    <box ref={animate} spacing={spacing.sm}>
      {WORKSPACE_IDS.map((id) => (
        <WorkspaceButton id={id} position={position} />
      ))}
    </box>
  );
}
