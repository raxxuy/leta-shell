import Gio from "gi://Gio?version=2.0";
import GLib from "gi://GLib?version=2.0";

export const buildPath = (...segments: string[]): string =>
  GLib.build_filenamev(segments);

export const fileExists = (path: string): boolean =>
  GLib.file_test(path, GLib.FileTest.EXISTS);

export const ensureDir = (path: string): void =>
  void GLib.mkdir_with_parents(path, 0o755);

export const modifiedTime = (path: string): number | null =>
  fileExists(path)
    ? Gio.File.new_for_path(path)
        .query_info("time::modified", Gio.FileQueryInfoFlags.NONE, null)
        .get_attribute_uint64("time::modified")
    : null;

export const moveFile = (source: string, destination: string): boolean =>
  Gio.File.new_for_path(source).move(
    Gio.File.new_for_path(destination),
    Gio.FileCopyFlags.OVERWRITE,
    null,
    null,
  );
