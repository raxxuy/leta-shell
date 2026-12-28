import GLib from "gi://GLib?version=2.0";

export const formatTime = (seconds: number): string =>
  GLib.DateTime.new_from_unix_utc(Math.floor(seconds))?.format(
    seconds < 3600 ? "%-M:%S" : "%-H:%M:%S",
  ) ?? "";
