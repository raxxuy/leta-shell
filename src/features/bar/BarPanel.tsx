import { type GnimNode, Portal } from "gnim";
import CloseOnEscape from "@/components/CloseOnEscape";
import type { WindowProps } from "@/components/types";
import { Align, Orientation } from "@/enums";
import { useAnchor } from "@/hooks/useAnchor";
import { useTheme } from "@/hooks/useTheme";
import { toggle } from "@/lib/requests";
import BarButton, { type BarButtonProps } from "./BarButton";

export interface BarPanelProps
  extends Omit<WindowProps, "visible">,
    Pick<BarButtonProps, "icon" | "tooltipText" | "visible"> {
  children: GnimNode;
  class?: string;
  name: string;
}

export default function BarPanel({
  application,
  children,
  class: className = "min-w-80 rounded-[20px] p-4",
  monitor,
  name,
  ...button
}: BarPanelProps) {
  const { alignToAnchor, setAnchor } = useAnchor();
  const { spacing } = useTheme();

  return (
    <>
      <BarButton
        {...button}
        onClicked={() => toggle(name, application)}
        ref={setAnchor}
      />
      <Portal mount={application}>
        <layerwindow
          anchor={["top", "bottom", "left", "right"]}
          application={application}
          hideOnClose
          keyboardMode="on-demand"
          monitor={monitor}
          name={name}
          namespace="leta-shell"
        >
          <CloseOnEscape />
          <overlay>
            <button actionName="window.close" focusable={false} />
            <box
              class={`glass mx-2 mt-2 border ${className}`}
              halign={Align.END}
              onMap={alignToAnchor}
              orientation={Orientation.VERTICAL}
              slot="overlay"
              spacing={spacing.sm}
              valign={Align.START}
            >
              {children}
            </box>
          </overlay>
        </layerwindow>
      </Portal>
    </>
  );
}
