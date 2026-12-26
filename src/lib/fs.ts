import Gio from "gi://Gio?version=2.0";
import GLib from "gi://GLib?version=2.0";

export const buildPath = (...segments: string[]): string =>
  GLib.build_filenamev(segments);

export const fileExists = (path: string): boolean =>
  GLib.file_test(path, GLib.FileTest.EXISTS);

export const ensureDir = (path: string): void =>
  void GLib.mkdir_with_parents(path, 0o755);

const queryInfo = (path: string, attribute: string): Gio.FileInfo =>
  Gio.File.new_for_path(path).query_info(
    attribute,
    Gio.FileQueryInfoFlags.NONE,
    null,
  );

export const modifiedTime = (path: string): number =>
  queryInfo(path, "time::modified").get_attribute_uint64("time::modified");

export const isImage = (path: string): boolean =>
  !!queryInfo(path, "standard::content-type")
    .get_content_type()
    ?.startsWith("image/");

export const moveFile = (source: string, destination: string): boolean =>
  Gio.File.new_for_path(source).move(
    Gio.File.new_for_path(destination),
    Gio.FileCopyFlags.OVERWRITE,
    null,
    null,
  );
