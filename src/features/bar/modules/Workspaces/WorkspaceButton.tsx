import { computed } from "gnim";
import { POINTER } from "@/constants";
import { Align } from "@/enums";
import { useHyprland } from "@/hooks/useHyprland";

const stateClasses = {
  focused: "min-w-8 bg-muted",
  occupied: "min-w-2 bg-muted/60",
  empty: "min-w-2 bg-muted/25",
} as const;

interface WorkspaceButtonProps {
  id: number;
}

export default function WorkspaceButton({ id }: WorkspaceButtonProps) {
  const { focusedWorkspace, workspaces, focusWorkspace } = useHyprland();

  const state = computed(() => {
    if (focusedWorkspace()?.id === id) return "focused";

    if (workspaces().some((workspace) => workspace.id === id)) {
      return "occupied";
    }

    return "empty";
  });

  const workspaceClass = state.as(
    (s) =>
      `min-h-2 rounded-full transition-[min-width,background-color] ${stateClasses[s]}`,
  );

  return (
    <button
      cursor={POINTER}
      focusable={false}
      onClicked={() => focusWorkspace(id)}
      valign={Align.CENTER}
    >
      <box class={workspaceClass} />
    </button>
  );
}
