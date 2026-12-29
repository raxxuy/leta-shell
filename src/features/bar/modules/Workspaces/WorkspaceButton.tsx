import { type Accessor, computed } from "gnim";
import { POINTER } from "@/constants";
import { Align } from "@/enums";
import { useHyprland } from "@/hooks/useHyprland";
import { useTheme } from "@/hooks/useTheme";
import { EMPTY_OPACITY, OCCUPIED_OPACITY } from "./constants";

interface WorkspaceButtonProps {
  id: number;
  position: Accessor<number>;
}

export default function WorkspaceButton({
  id,
  position,
}: WorkspaceButtonProps) {
  const { workspaces, focusWorkspace } = useHyprland();
  const { pixelSize } = useTheme();

  const focus = computed(() => Math.max(0, 1 - Math.abs(id - position())));

  const occupied = computed(() =>
    workspaces().some((workspace) => workspace.id === id),
  );

  const opacity = computed(() =>
    Math.max(focus(), occupied() ? OCCUPIED_OPACITY : EMPTY_OPACITY),
  );

  const width = computed(() => {
    const dot = pixelSize.xs();
    return Math.round(dot + (pixelSize["3xl"]() - dot) * focus());
  });

  return (
    <button
      cursor={POINTER}
      focusable={false}
      onClicked={() => focusWorkspace(id)}
      valign={Align.CENTER}
    >
      <box
        class="bg-foreground min-h-2 rounded-full"
        opacity={opacity}
        widthRequest={width}
      />
    </button>
  );
}
