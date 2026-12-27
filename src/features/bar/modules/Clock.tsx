import GLib from "gi://GLib?version=2.0";
import { createPoll } from "@gnim-js/io/timer";
import { useTheme } from "@/hooks/useTheme";

const now = () => GLib.DateTime.new_now_local();

export default function Clock() {
  const { spacing } = useTheme();

  const clock = createPoll(now(), 1000, now);

  return (
    <box spacing={spacing.sm}>
      <label
        class="text-foreground/80 text-sm"
        label={clock.as((time) => time?.format("%a %-d %b") ?? "")}
      />
      <label
        class="text-foreground text-sm font-medium"
        label={clock.as((time) => time?.format("%H:%M") ?? "")}
      />
    </box>
  );
}
