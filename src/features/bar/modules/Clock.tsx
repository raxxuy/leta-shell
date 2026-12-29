import GLib from "gi://GLib?version=2.0";
import { createPoll } from "@gnim-js/io/timer";

const now = () => GLib.DateTime.new_now_local();

export default function Clock() {
  const clock = createPoll(now(), 1000, now);

  return (
    <label
      class="text-foreground text-sm font-medium"
      label={clock.as((time) => time?.format("%a %-d %b %H:%M") ?? "")}
    />
  );
}
