import { Portal } from "gnim";
import type { WindowProps } from "@/components/types";
import BarButton from "@/features/bar/BarButton";
import { useAnchor } from "@/hooks/useAnchor";
import { useMedia } from "@/hooks/useMedia";
import { toggle } from "@/lib/requests";
import MediaWindow from "./MediaWindow";

export default function Media(props: Omit<WindowProps, "visible">) {
  const { alignToAnchor, setAnchor } = useAnchor();
  const { players } = useMedia();

  return (
    <>
      <BarButton
        icon="circlePlay"
        onClicked={() => toggle("media", props.application)}
        ref={setAnchor}
        tooltipText="Now Playing"
        visible={players.as(({ length }) => length > 0)}
      />
      <Portal mount={props.application}>
        <MediaWindow {...props} onPanelMap={alignToAnchor} />
      </Portal>
    </>
  );
}
